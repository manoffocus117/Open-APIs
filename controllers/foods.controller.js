import { ObjectId } from "mongodb";
import { get_database } from "../config/database.js";

const get_foods = async (req, res) => {
      try {
            const database = get_database();
            const foods_collection = database.collection("foods");

            // Get query parameters
            const { category, search } = req.query;

            // Build MongoDB query
            const query = {};

            // Category filtering
            if (category) {
                  query.category = {
                        $regex: category,
                        $options: "i",
                  };
            }

            // Search functionality
            if (search) {
                  query.$or = [
                        { name: { $regex: search, $options: "i" } },
                        { description: { $regex: search, $options: "i" } },
                        { ingredients: { $regex: search, $options: "i" } },
                        { cuisine: { $regex: search, $options: "i" } },
                  ];
            }

            // Get filtered foods
            const result = await foods_collection.find(query).toArray();

            res.send(result);
      } catch (error) {
            res.status(500).send({
                  message: "failed to get foods",
                  error: error.message,
            });
      }
};

const get_single_food = async (req, res) => {
      try {
            const database = get_database();
            const foods_collection = database.collection("foods");

            const id = req.params.id;
            const query = { _id: new ObjectId(id) };

            const result = await foods_collection.findOne(query);
            res.send(result);
      } catch (error) {
            res.status(500).send({
                  message: "failed to get food",
                  error: error.message,
            });
      }
};

export { get_foods, get_single_food };
