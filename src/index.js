import dotenv from 'dotenv';
dotenv.config();
import connectDB from './db/index.js';
import mongoose from 'mongoose';


connectDB();