const fileOptions = {
  types: [
    {
      description: 'Text/JSON file',
      accept: {
        'text/plain': ['.txt'],
        'application/json': ['.json'],
      },
    },
  ],
  excludeAcceptAllOption: true,
  multiple: false,
};
const loadOptions = {
  keepExistingData: true,
};
let fileHandle;

function reader(file, callback) {
  const fileReader = new FileReader();
  fileReader.onload = () => callback(null, fileReader.result);
  fileReader.onerror = (err) => callback(err);
  fileReader.readAsText(file);
}

export const openFile = async () => {
  try {
    fileHandle = (await window.showOpenFilePicker(fileOptions))[0];
  } catch {
    return '';
  }
  const file = await fileHandle.getFile();
  return new Promise((resolve, reject) =>
    reader(file, (err, res) => {
      err && reject(err);
      resolve(res);
    }),
  );
};

export const saveFile = async (data) => {
  const writable = await fileHandle.createWritable();
  await writable.write(data);
  await writable.close();
};

export const saveAs = async (data) => {
  try {
    fileHandle = await window.showSaveFilePicker(fileOptions);
  } catch {
    return;
  }
  await saveFile(data);
};
