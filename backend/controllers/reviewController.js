const Review = require("../models/Review");

const addReview = async (req, res) => {

    try {

        const {
            fullName,
            subject,
            reviewText,
            rating
        } = req.body;

        const review = await Review.create({
            companyId: req.params.companyId,
            fullName,
            subject,
            reviewText,
            rating
        });

        res.status(201).json({
            success: true,
            message: "Review Added Successfully",
            review
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getReviews = async (req, res) => {

    try {

        const reviews = await Review.find({
            companyId: req.params.companyId
        }).sort({
            createdAt: -1
        });

        const totalRatings = reviews.reduce(
            (sum, item) => sum + item.rating,
            0
        );

        const averageRating =
            reviews.length > 0
                ? (totalRatings / reviews.length).toFixed(1)
                : 0;

        res.status(200).json({
            success: true,
            averageRating,
            totalReviews: reviews.length,
            reviews
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const likeReview = async (req, res) => {

    try {

        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review Not Found"
            });
        }

        review.likes += 1;

        await review.save();

        res.status(200).json({
            success: true,
            message: "Review Liked",
            review
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    addReview,
    getReviews,
    likeReview
};