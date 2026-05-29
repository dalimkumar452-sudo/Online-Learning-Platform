const Course = require('../models/Course');
const User = require('../models/User');

exports.getRecommendations = async (req, res) => {
    try {
        const userId = req.user.id; // Comes from auth middleware
        const user = await User.findById(userId);
        
        if (!user) return res.status(404).json({ message: "User not found" });

        const recommendedCourses = await Course.find({
            tags: { $in: user.skills }
        }).limit(5);

        res.status(200).json(recommendedCourses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};