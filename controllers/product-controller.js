import { Product } from "../models/product.js";

export const insertSampleProducts = async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: "Wireless Mouse",
        category: "Electronics",
        price: 799,
        inStock: true,
        tags: ["gadget", "usb", "computer"],
      },
      {
        name: "Bluetooth Headphones",
        category: "Electronics",
        price: 2499,
        inStock: true,
        tags: ["music", "wireless", "audio"],
      },
      {
        name: "Running Shoes",
        category: "Footwear",
        price: 3499,
        inStock: true,
        tags: ["sports", "men", "comfort"],
      },
      {
        name: "Casual Shirt",
        category: "Clothing",
        price: 1199,
        inStock: true,
        tags: ["fashion", "cotton", "men"],
      },
      {
        name: "Gaming Keyboard",
        category: "Electronics",
        price: 2999,
        inStock: false,
        tags: ["rgb", "gaming", "mechanical"],
      },
      {
        name: "Water Bottle",
        category: "Accessories",
        price: 299,
        inStock: true,
        tags: ["bottle", "plastic-free", "eco"],
      },
      {
        name: "Smart Watch",
        category: "Electronics",
        price: 5999,
        inStock: true,
        tags: ["wearable", "fitness", "tracker"],
      },
      {
        name: "Yoga Mat",
        category: "Fitness",
        price: 899,
        inStock: true,
        tags: ["exercise", "home", "gym"],
      },
      {
        name: "LED Monitor 24 inch",
        category: "Electronics",
        price: 10999,
        inStock: false,
        tags: ["display", "office", "gaming"],
      },
      {
        name: "Backpack",
        category: "Accessories",
        price: 1599,
        inStock: true,
        tags: ["bag", "travel", "school"],
      },
      {
        name: "Power Bank 20000mAh",
        category: "Electronics",
        price: 2299,
        inStock: true,
        tags: ["battery", "mobile", "charger"],
      },
      {
        name: "Sunglasses",
        category: "Accessories",
        price: 799,
        inStock: true,
        tags: ["fashion", "UV", "men"],
      },
      {
        name: "Notebook",
        category: "Stationery",
        price: 149,
        inStock: true,
        tags: ["study", "paper", "writing"],
      },
      {
        name: "Office Chair",
        category: "Furniture",
        price: 7499,
        inStock: false,
        tags: ["ergonomic", "home", "work"],
      },
      {
        name: "Table Lamp",
        category: "Furniture",
        price: 1299,
        inStock: true,
        tags: ["lighting", "study", "LED"],
      },
    ];
    const result = await Product.insertMany(sampleProducts);
    res.status(200).json({
      success: true,
      data: `Inserted ${result.length} sample products`,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "failed to insert sample products in database",
    });
  }
};
export const getAllCategorySamplePrice = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $match: {
          inStock: true,
        },
      },
      {
        $group: {
          _id: "$category",
          avgPrice: {
            $avg: "$price",
          },
          count: {
            $sum: 1,
          },
        },
      },
    ]);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Internal error please try again",
    });
  }
};
export const getCategoryDetails = async(req,res) => {
    try{
        const {category} = req.body;
      const result = await Product.aggregate([
          {
            $match:{
                category:category
            },
        },
        {  
             $group: {
                _id:null,
                totalRevenue: {
                    $sum : "$price"
                },
                maxPrice:{
                    $max:"$price"
                },
                minPrice:{
                    $min:"$price"
                }
            },
        },
        {
            $project:{
                _id:0,
                totalRevenue:1,
                maxPrice:1,
                minPrice:1
            }
          }
      ])
      res.status(200).json({
         success: true,
         data : result
      })

    }catch(e){
        console.error(e);
        res.status(500).json({
            success: false,
            message: 'Internal error occurs Please try again'
        })
    }
};
