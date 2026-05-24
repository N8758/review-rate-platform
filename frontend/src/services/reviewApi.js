import axios from "axios";

const API=
axios.create({

baseURL:
import.meta.env.
VITE_API_URL

});

export const
getReviews=
(id)=>
API.get(
`/review/${id}`
);

export const
addReview=
(id,data)=>
API.post(
`/review/${id}`,
data
);

export const
likeReview=
(id)=>
API.patch(
`/review/like/${id}`
);