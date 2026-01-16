exports.getProducts = async (req, res) => {
  try{
    const email = req.user.email;
    const username = email.split("@")[0];

    res.status(200).json({
      authenticated : true,
      username, email
    });
  } catch (err){
    res.status(500).json({
      authenticated : false,
      message : err.message || "Failed to fetch the products"
    });
  }
};
