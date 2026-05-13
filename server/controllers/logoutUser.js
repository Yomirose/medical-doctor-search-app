async function logoutUser(req, res) {
  try {
    // clear access token cookie
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
      sameSite: "strict"
    });

    // clear refresh token cookie
    res.cookie("refreshToken", "", {
      httpOnly: true,
      expires: new Date(0),
      sameSite: "strict"
    });

    return res.status(200).json({
      message: "Logged out successfully"
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}

module.exports = logoutUser;