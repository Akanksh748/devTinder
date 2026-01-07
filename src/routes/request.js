const express = require("express");
const requestRouter = express.Router();

const ConnectionRequest = require("../models/connectionRequest");
const userAuth = require("../middlewares/auth");

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus=["ignored","interested"];
      if(!allowedStatus.includes(status)){
        return res.status(400).json({message:"invalid status type:"+status});

      }

      const toUser=await User.findBy(toUserId);
      if(!toUser){
        return res.status(404).json({message:"user not found"});      }
      const existingConnectRequest=await Connection.findOne({
        $or:[
            { fromUserId,toUserId},
            {fromUserId:toUserId,toUserId:fromUserId},
        ],
      });

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.json({
        message: "Connection request sent successfully!",
        data,
      });
    } catch (err) {
      res.status(400).send("ERROR: " + err.message);
    }
  }
);

module.exports = requestRouter;
