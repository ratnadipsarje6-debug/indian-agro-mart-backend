const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Schema
 *
 * Stores information about registered users. Each user has a name, email
 * and hashed password. The email field is set to be unique so that two
 * users cannot register with the same email. Timestamps are enabled to
 * automatically manage createdAt and updatedAt fields【415992574726145†L1296-L1304】.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter your name'],
    },
    email: {
      type: String,
      required: [true, 'Please enter your email'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Please enter a password'],
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre‑save hook to hash the user's password before saving the document. The
 * password will only be hashed if it has been modified. This makes sure
 * that on subsequent updates the password isn't rehashed inadvertently.
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    return next();
  } catch (err) {
    return next(err);
  }
});

/**
 * Instance method to compare an entered password with the hashed password
 * stored on the user document. Returns true if the passwords match, false
 * otherwise.
 *
 * @param {string} enteredPassword The plaintext password entered by the user
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);