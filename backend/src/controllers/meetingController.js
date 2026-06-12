import Meeting from "../models/Meeting.js";

 const createMeeting = async (req, res) => {
  try {
    console.log(req.body);
    const {
      title,
      participants,
      meetingDate,
      transcript,
    } = req.body;

    const meeting = await Meeting.create({
      title,
      participants,
      meetingDate,
      transcript,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Meeting created successfully",
      data: meeting,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};          
     
 const getMeetings = async (
  req,
  res
) => {
  try {
    
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const meetings =
      await Meeting.find()
        .skip((page - 1) * limit)
        .limit(limit);

    const total =
      await Meeting.countDocuments();

    res.status(200).json({
      success: true,
      total,
      page,
      data: meetings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getMeetingById =
  async (req, res) => {
    try {
      const meeting =
        await Meeting.findById(
          req.params.id
        );

      if (!meeting) {
        return res.status(404).json({
          success: false,
          message:
            "Meeting not found",
        });
      }

      res.status(200).json({
        success: true,
        data: meeting,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

 export {
  createMeeting,
  getMeetings,
  getMeetingById,
};
