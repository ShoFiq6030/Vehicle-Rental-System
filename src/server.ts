import app from "./app";
import config from "./config";
// import "./config/autoReturn";

const port = config.port;

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
