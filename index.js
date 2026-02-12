/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */


// import { https } from "firebase-functions";
// import express, { json } from "express";
// import cors from "cors";

// import { sendOtp } from "./controllers/emailController";

// const app = express();
// app.use(cors({ origin: true }));
// app.use(json());

// app.get("/", (req, res) => {
//   res.send("Email service running");
// });

// app.post("/send-otp", sendOtp);

// export const emailService = https.onRequest(app);


const { onRequest } = require("firebase-functions/v2/https");
const express = require("express");
const cors = require("cors");

const emailRoutes = require("./routes/email.routes");

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Firebase is working 🚀");
});
 
app.use("/email", emailRoutes);

exports.api = onRequest(app);



// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
// setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });
