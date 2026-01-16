const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");


const userSchema = new mongoose.Schema({
  
  email: {
    type: String,
    required : true,
    unique : true
  },
  password : {
    type : String,
    required : true
  }
 
});

userSchema.pre("save", async function () {
  // IMPORTANT: use function(), NOT arrow function
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});


userSchema.methods.comparePassword = function(enteredpassword) {
  console.log(this.password, enteredpassword);
  return bcrypt.compare(enteredpassword, this.password);
}

module.exports = mongoose.model("User", userSchema);
