const path = require('path');
const express = require('express');
const multer = require('multer');
const hotelController=require('../controllers/hotelController')
const {
  webhookHandler
} = require("../controllers/hotelController");
const router = express.Router();
const storage = multer.diskStorage({});
const upload = multer({
    storage: storage,
    // limits:{fileSize:500000}
  });
  router.use(express.static('public'));
  router.post('/signup', 
  upload.fields([
    // { name: "hotelImages", maxCount: 1 },         // hotelImg1,2,3,4 as array of images     // video
    { name: "hotelImage", maxCount: 1 },
    { name: "staffImages", maxCount: 10 },   // staff images
    { name: "ownerImages", maxCount: 4 },    // owner1,2,3,4 image
  ])
  , hotelController.hotelRegister);
  router.post('/getHotelName',hotelController.getHotelName)
  router.post('/loginWithOtp',hotelController.getOtp)
  router.post('/compareOtp',hotelController.compareOtp)
  router.post("/refreshAccessToken", hotelController.refreshAccessToken);
  router.post('/switchProfile',hotelController.switchProfile)
  router.post('/deleteSwitchProfile',hotelController.deleteSwitchProfile)
  router.get('/getRoomDetails/:id',hotelController.getRoomDetails)
  router.post('/addCustomerDetails/:id',hotelController.addCustomerDetails)
  router.get('/getCustomerDetails/:id',hotelController.getCustomerDetails)
  router.post('/deleteCustomerDetails/:id',hotelController.deleteCustomerDetails)
  router.post('/deletePersonalCustomerDetails/:id',hotelController.deletePersonalCustomerDetails)
  router.post('/updateCustomerDetails/:id',hotelController.updateCustomerDetails)
  router.post('/addCustomerDetailsAdvance/:id',hotelController.addCustomerDetailsAdvance)
  router.get('/getCustomerDetailsAdvance/:id',hotelController.getCustomerDetailsAdvance)
  router.post('/deleteCustomerDetailsAdvance/:id',hotelController.deleteCustomerDetailsAdvance)
  router.post('/updateCustomerDetailsAdvance/:id',hotelController.updateCustomerDetailsAdvance)
  router.post('/deleteReportCustomerDetails/:id',hotelController.deleteReportCustomerDetails)
  router.post('/updateMyProfile',upload.single("updateImg"),hotelController.updateMyProfile)
  router.post('/addStaff',upload.single("staffImg"),hotelController.addStaffDetails)
  router.get('/getStaffPlusOwner/:id',hotelController.getStaffPlusOwner)
  router.post('/deleteStaffOwner/:id',hotelController.deleteStaffOwner)
  router.post('/updateStaff',upload.single("updateImg"),hotelController.updateStaffProfile)
  router.post('/addOwner',upload.single("ownerImg"),hotelController.addOwner)
  router.post('/addRoom',hotelController.addRoom)
  router.post('/deleteRoom',hotelController.deleteRoom)
  router.post('/addFloor',hotelController.addFloor)
  router.post('/deleteFloor',hotelController.deleteFloor)
  router.post('/addMaintenanceCleanRoom/:id',hotelController.addMaintenanceCleanRoom)
  router.get('/getMaintenanceCleanRoom/:id',hotelController.getMaintenanceCleanRoom)
  router.post('/deleteMaintenanceCleanRoom/:id',hotelController.deleteMaintenanceCleanRoom)
  router.post('/deleteHotel',hotelController.deleteHotel)
  router.post('/updateHotelImg',upload.single("updateHotelImg"),hotelController.updateHotelImage)
  router.post('/addNotificationToken/:id',hotelController.addNotifcationToken)
  router.post('/getNotificationToken/:id',hotelController.getNotifcationToken)
  router.post('/deleteNotificationToken/:id',hotelController.deleteNotifcationToken)
  router.get('/getMessageNotify/:id',hotelController.getMessageNotify)
  router.post("/create/:id",hotelController.createSubscription);
  router.post(
    "/webhook",
    webhookHandler
  );
  router.get('/getExpiredSubscription/:id',hotelController.getExpiredSubscription)
  router.get('/getActiveSubscription/:id',hotelController.getActiveSubscription)
  // router.get('/status/:id',hotelController.getStatus)
  router.post("/app-open/:id",hotelController.onAppOpen);
  router.get("/free-trial/:id",hotelController.getFreeTrialSubscription);
  router.get("/getCheckoutMessage/:id",hotelController.getCheckOutMessage);
  router.get("/getAllHotel/:id",hotelController.getAllHotel);
  router.post('/deleteAdminStaffOwner/:id',hotelController.deleteAdminStaffOwner)
  router.get("/getAllName/:id",hotelController.getAllName);
  router.post("/deleteName/:id",hotelController.deleteName);
  router.get("/getAllHotelName/:id",hotelController.getAllHotelName);
  router.post("/deleteHotelName/:id",hotelController.deleteHotelName);
  router.post("/sendEmail/:id",hotelController.sendEmail);
  router.post("/replyEmail/:id",hotelController.replyEmail);
  router.post("/accessAmount/:id",hotelController.accessAmount);
  router.get("/getAccessAmount/:id",hotelController.getAccessAmount);
  router.post("/revokeAccessAmount/:id",hotelController.revokeAccessAmount);
  router.get("/getAllAdminName/:id",hotelController.getAllAdminName);
  router.post("/addGeminiApi/:id",hotelController.addGeminiApi);
  router.get("/getGeminiApi/:id",hotelController.getGeminiApi);
  module.exports = router;

