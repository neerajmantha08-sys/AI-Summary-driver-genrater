import { generateDebriefReport } from '../services/geminiService.js';
import { createGeneration } from '../services/databaseService.js';

export const handleGenerate = async (req, res, next) => {
  const startTime = Date.now();
  try {
    const {
      driverName,
      supervisorName,
      tripDate,
      vehicleNumber,
      route,
      deliveryStatus,
      tripIssues = '',
      delays = '',
      deliveryNotes = '',
      additionalComments = ''
    } = req.body;

    const inputDataObj = {
      driverName,
      supervisorName,
      tripDate,
      vehicleNumber,
      route,
      deliveryStatus,
      tripIssues,
      delays,
      deliveryNotes,
      additionalComments
    };

    let aiOutput;
    try {
      aiOutput = await generateDebriefReport(inputDataObj);
    } catch (aiError) {
      console.error('Gemini Service Failed inside Controller:', aiError);
      return res.status(aiError.message.includes('Authentication') ? 401 : 502).json({
        error: aiError.message.includes('Authentication') ? 'AI Authentication Error' : 'AI Generation Error',
        message: aiError.message
      });
    }

    const responseTime = Date.now() - startTime;

    const generation = await createGeneration({
      driver: driverName,
      supervisor: supervisorName,
      inputData: inputDataObj,
      aiOutput,
      responseTime
    });

    return res.status(201).json({
      id: generation.id,
      driverName: generation.driver,
      supervisorName: generation.supervisor,
      inputData: inputDataObj,
      aiResponse: generation.ai_output,
      createdAt: generation.created_at,
      responseTime: generation.response_time
    });

  } catch (error) {
    console.error('generateController Error:', error);
    next(error);
  }
};
