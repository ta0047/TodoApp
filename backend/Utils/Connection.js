import { connect } from 'mongoose';

export const ConnectDB = async () => {
  try {
    const connection = await connect(process.env.MONGODB_URI);
    if (!connection) {
      console.log("Connection Error");
    }
    else {
      console.log("Connected With DB");
    }
  }
  catch (error) {
    console.log(error.message)
  }
}




