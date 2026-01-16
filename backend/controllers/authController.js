const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      "SECRET_KEY",
      { expiresIn: "2h" }
    );

    // Set token in HTTP-only cookie
    res.cookie("token", token, { httpOnly: true });

    // Respond with user data and success message
    res.status(201).json({
      authenticated: true,
      message: "User registered successfully",
      user: { id: user._id, email: user.email },
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message || "Registration failed",
    });
  }
};

exports.loginUser = async (req, res) => {

  try{
    console.log('received request',req.body)
    
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
      authenticated : false,
      message : "User not found"
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({
    authenticated : false,
    message : "Invalid credentials"
    });
    }

    const token = jwt.sign(
      { id: user._id,
        email : user.email
      },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true });
    res.status(200).json({
      authenticated: true,
      message: "Login successful",
      user: {
        id: user._id,
        email: user.email
      }
    });
  }catch(err){
    res.status(500).json({
      authenticated : false,
      message : err.message || "Login failed"
    });
  }

};

exports.checkAuth = (req,res) => {
    if(req.user) {
        return res.status(200).json({
            authenticated : true,
            user : req.user
        });
    }else{
        return res.status(401).json({
            authenticated : false,
            message : "Not authenticated"
        });
    }
};

exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return res.status(200).json({
    authenticated: false,
    message: "Logged out successfully",
  });
};


