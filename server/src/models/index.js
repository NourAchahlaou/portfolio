import mongoose from 'mongoose';
const { Schema, model } = mongoose;

export const Admin = model('Admin', new Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, select: false }, // never returned by default
}, { timestamps: true }));

export const Project = model('Project', new Schema({
  title:          { type: String, required: true, trim: true, maxlength: 120 },
  title_fr:       { type: String, trim: true, maxlength: 120 },
  description:    { type: String, required: true, maxlength: 1000 },
  description_fr: { type: String, maxlength: 1000 },
  tech:        [{ type: String, trim: true }],
  github:      { type: String, trim: true },
  live:        { type: String, trim: true },
  image:       { type: String, trim: true }, // cover image URL, e.g. /projects/foo.jpg or a hosted URL
  video:       { type: String, trim: true }, // short demo clip URL (mp4/webm), plays muted on hover
  featured:    { type: Boolean, default: false },
  order:       { type: Number, default: 0 },
}, { timestamps: true }));

export const Experience = model('Experience', new Schema({
  company:     { type: String, required: true, trim: true, maxlength: 100 },
  role:        { type: String, required: true, trim: true, maxlength: 150 },
  role_fr:     { type: String, trim: true, maxlength: 150 },
  period:      { type: String, required: true, trim: true },
  location:    { type: String, trim: true },
  location_fr: { type: String, trim: true },
  bullets:     [{ type: String, maxlength: 500 }],
  bullets_fr:  [{ type: String, maxlength: 500 }],
  tech:        [{ type: String, trim: true }],
  order:       { type: Number, default: 0 },
}, { timestamps: true }));

export const Skill = model('Skill', new Schema({
  category: { type: String, required: true, trim: true, maxlength: 60 },
  items:    [{ type: String, trim: true }],
  order:    { type: Number, default: 0 },
}, { timestamps: true }));

export const Message = model('Message', new Schema({
  name:    { type: String, required: true, trim: true, maxlength: 100 },
  email:   { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, trim: true, maxlength: 200 },
  body:    { type: String, required: true, maxlength: 5000 },
  read:    { type: Boolean, default: false },
}, { timestamps: true }));
