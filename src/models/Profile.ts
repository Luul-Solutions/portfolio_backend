import { DataTypes } from "sequelize";
import { sequelize } from "../config/database";

export const Profile = sequelize.define("Profile", {
  name: DataTypes.STRING,
  bio: DataTypes.TEXT,
  location: DataTypes.STRING,
  nationality: DataTypes.STRING,
  availability: DataTypes.STRING,
  dataOfBirth: DataTypes.DATEONLY,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  address: DataTypes.STRING,
  github: DataTypes.STRING,
  twitter: DataTypes.STRING,
  linkedin: DataTypes.STRING,
  expectedSalary: DataTypes.STRING,
  ownACar: DataTypes.BOOLEAN,
  haveDrivingLicense: DataTypes.BOOLEAN,
  noticePeriod: DataTypes.STRING,
  immigrationStatus: DataTypes.STRING,
  referees: DataTypes.TEXT,
  willingToRelocate: DataTypes.BOOLEAN,
  languages: DataTypes.STRING,
  skills: DataTypes.TEXT,
});
