import Review from "models/Review.js";

export const addReview = async (req, res) => {
  const { productId, rating, comment } = req.body;

  const review = new Review({
    product: productId,
    user: req.user._id,
    rating,
    comment,
  });
  await review.save();

  res.status(201).json(review);
};

export const getReviews = async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId }).populate(
    "user",
    "name"
  );
  res.json(reviews);
};
