const express = require("express");
const router = express.Router();
const { registerCamp, getAllRegistrations, getAllRegistrationsByEmail, registerCampDelete, isUserAlreadyJoined, updateConfirmation, getOrganizerCamps, getRegisteredUsersForOrganizer } = require("../Controllers/registerController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/register-camp", verifyJWT, registerCamp);

router.get("/register-camp", verifyJWT,  getAllRegistrations);

router.get("/register-camp/is-joined/:campId", isUserAlreadyJoined);

router.get("/organizer-camp", verifyJWT, getOrganizerCamps);
router.get("/registered-users/:email", getRegisteredUsersForOrganizer);

router.get("/register-camp/:email", verifyJWT, getAllRegistrationsByEmail);

router.patch("/register-camp/confirm/:id", verifyJWT, updateConfirmation);


router.delete("/register-camp/:id", verifyJWT, registerCampDelete);


module.exports = router;
