import { Request, Response } from "express";
import { Profile } from "../models/Profile";

export const createProfile = async (req: Request, res: Response) => {
  const profile = await Profile.create(req.body);
  res.json(profile);
};

export const getProfiles = async (_: Request, res: Response) => {
  const profiles = await Profile.findAll();
  res.json(profiles);
};

export const getProfile = async (req: Request, res: Response) => {
  const profile = await Profile.findByPk(req.params.id);
  if (profile) res.json(profile);
  else res.status(404).json({ error: "Not found" });
};

export const updateProfile = async (req: Request, res: Response) => {
  const profile = await Profile.findByPk(req.params.id);
  if (profile) {
    await profile.update(req.body);
    res.json(profile);
  } else res.status(404).json({ error: "Not found" });
};

export const deleteProfile = async (req: Request, res: Response) => {
  const deleted = await Profile.destroy({ where: { id: req.params.id } });
  res.json({ deleted });
};
