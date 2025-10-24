const express = require("express");
const { ServerConfig, Queue } = require("./config");
const amqplib = require("amqplib");
const mailSender = require("./config/email-config");
const { emailService } = require("./services");
const apiRoutes = require("./routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

async function connectQueue() {
  try {
    const connection = await amqplib.connect("amqp://localhost");
    const channel = await connection.createChannel();
    channel.consume("noti-queue", async (data) => {
      const object = JSON.parse(`${Buffer.from(data.content)}`);
      await emailService.sendEmail("mohitdhanwani2754@gmail.com", object.recepientEmail, object.subject, object.text);
      channel.ack(data);
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

app.listen(ServerConfig.PORT, async () => {
  console.log(`Successfully started the server on PORT : ${ServerConfig.PORT}`);
  await connectQueue();
});
