import { Router } from "express";
import {
  createProfile,
  getProfiles,
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/profileController";

const router = Router();

// Create a new profile
router.post("/", createProfile);

// Get all profiles
router.get("/", getProfiles);

// Get a specific profile by ID
router.get("/:id", getProfile);

// Update a profile by ID
router.put("/:id", updateProfile);

// Delete a profile by ID
router.delete("/:id", deleteProfile);

export default router;
