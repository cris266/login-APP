const login = async (req, res) => {
    try {
        res.json({
            message: "Login successful",
            status: "success"
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            status: "error",
            error: error
        });
    }   
};

module.exports = {
    login,
};