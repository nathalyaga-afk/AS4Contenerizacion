const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

/**
 * Listado general de estudiantes
 * Usa la colección real: student
 */
exports.listStudents = onRequest({ cors: true }, async (req, res) => {
  try {
    const limit = Number(req.query.limit || 20);

    const snapshot = await db
      .collection("student")
      .limit(limit)
      .get();

    const data = snapshot.docs.map((doc) => ({
      id: doc.id, // ID único del documento Firestore
      ...doc.data()
    }));

    return res.status(200).json(data);
  } catch (error) {
    logger.error("Error en listStudents:", error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * Búsqueda por ID principal del dataset
 * Campo real en Firestore: "Student ID"
 * Ejemplo: ?studentId=16
 */
exports.getStudentById = onRequest({ cors: true }, async (req, res) => {
  try {
    const studentId = String(req.query.studentId || "").trim();

    if (!studentId) {
      return res.status(400).json({ error: "Debe enviar studentId" });
    }

    const snapshot = await db
      .collection("student")
      .where("Student ID", "==", studentId)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.status(404).json({ error: "No se encontró el estudiante" });
    }

    const doc = snapshot.docs[0];

    return res.status(200).json({
      id: doc.id,
      ...doc.data()
    });
  } catch (error) {
    logger.error("Error en getStudentById:", error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * Búsqueda por código único secundario
 * Como no existe campo codigoUnico en Firestore,
 * usamos el ID del documento
 * Ejemplo: ?codigo=03fvpyQ7Rnz8gonWhVp4
 */
exports.getStudentByCode = onRequest({ cors: true }, async (req, res) => {
  try {
    const codigo = String(req.query.codigo || "").trim();

    if (!codigo) {
      return res.status(400).json({ error: "Debe enviar codigo" });
    }

    const doc = await db.collection("student").doc(codigo).get();

    if (!doc.exists) {
      return res.status(404).json({ error: "No se encontró el estudiante" });
    }

    return res.status(200).json({
      id: doc.id,
      ...doc.data()
    });
  } catch (error) {
    logger.error("Error en getStudentByCode:", error);
    return res.status(500).json({ error: error.message });
  }
});