import mongoose from 'mongoose';

const checkConnectionDB = async () => {
  await mongoose
    .connect('mongodb://127.0.0.1:27017/libraryAPP')
    .then(() => {
      console.log('Suceccs DB Connection ^_^');
    })
    .catch((error) => {
      console.log(`Failed to Connect To DB ¯\_(ツ)_/¯ `, error);
    });
};

export default checkConnectionDB;
