import env from "dotenv";

env.config();

const { connectDb } = await import("./db/app.js");
const { default: app } = await import("./app.js");

connectDb()
  .then(() => {
    app.on("Error", (error) => {
      console.log(`Error is: ${error}`);
      throw error;
    });

    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server is running at  http://localhost:${process.env.PORT}`);
    });
  })
  .catch(() => {
    console.log(` MongoDb Connection Error ::`);
  });
