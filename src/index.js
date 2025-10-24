const express = require("express");
const { ServerConfig } = require("./config");
const mailSender = require("./config/email-config");
const apiRoutes = require("./routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

app.listen(ServerConfig.PORT, async () => {
  console.log(`Successfully started the server on PORT : ${ServerConfig.PORT}`);
  try {
    const response = await mailSender.sendMail({
      from: ServerConfig.GMAIL_SERVICE_EMAIL,
      to: "soronej444@fogdiver.com",
      subject: "Is this service working",
      text: "Yes this is working",
    });
    console.log(response);
  } catch (error) {
    console.log(error);
  }
});
