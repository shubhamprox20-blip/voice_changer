const express = require("express");
const multer = require("multer");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const app = express();

// =========================
// CREATE UPLOADS FOLDER
// =========================

if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

if (!fs.existsSync("outputs")) {
    fs.mkdirSync("outputs");
}

// =========================
// MULTER STORAGE
// =========================

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/");

    },

    filename: function (req, file, cb) {

        const ext = path.extname(file.originalname);

        cb(null, Date.now() + ext);

    }

});

const upload = multer({
    storage: storage
});

// =========================
// API ROUTE
// =========================

app.post("/convert", upload.single("audio"), (req, res) => {

    console.log("=================================");
    console.log("NEW REQUEST RECEIVED");

    try {

        if (!req.file) {

            console.log("No file uploaded");

            return res.status(400).send("No file uploaded");

        }

        console.log("Uploaded File:");
        console.log(req.file);

        // =========================
        // FULL PATHS
        // =========================

        const input = path.resolve(req.file.path);

        const output = path.resolve(
            `outputs/output_${Date.now()}.wav`
        );

        console.log("Input Path:");
        console.log(input);

        console.log("Output Path:");
        console.log(output);

        // =========================
        // PYTHON COMMAND
        // =========================

        const command =
            `"C:\\pinokio\\api\\applio.git\\app\\env\\Scripts\\python.exe" applio_infer.py "${input}" "${output}"`;

        console.log("Running Command:");
        console.log(command);

        // =========================
        // EXECUTE PYTHON
        // =========================

        exec(command, (error, stdout, stderr) => {

            console.log("========== STDOUT ==========");
            console.log(stdout);

            console.log("========== STDERR ==========");
            console.log(stderr);

            // =========================
            // ERROR
            // =========================

            if (error) {

                console.log("========== EXEC ERROR ==========");
                console.log(error);

                return res.status(500).send(
                    "Conversion failed:\n\n" +
                    stderr +
                    "\n\n" +
                    stdout
                );

            }

            // =========================
            // CHECK OUTPUT
            // =========================

            if (!fs.existsSync(output)) {

                console.log("Output file missing");

                return res.status(500).send(
                    "Output file not generated"
                );

            }

            console.log("Sending converted file...");

            // =========================
            // SEND FILE
            // =========================

            res.download(output);

        });

    } catch (err) {

        console.log("SERVER ERROR:");
        console.log(err);

        return res.status(500).send(err.toString());

    }

});

// =========================
// ERROR HANDLER
// =========================

app.use((err, req, res, next) => {

    console.log("========== GLOBAL ERROR ==========");
    console.log(err);

    res.status(500).send(err.message);

});

// =========================
// START SERVER
// =========================

app.listen(3000, () => {

    console.log("=================================");
    console.log("API running on port 3000");
    console.log("=================================");

});