import { Router, Request, Response } from 'express';
import { distributeTask } from '../services/agent-manager';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
    const payload = req.body;

    console.log(`[Agent Hub] Received Webhook:`, JSON.stringify(payload, null, 2));

    try {
        const result = await distributeTask(payload);
        res.status(200).json({
            success: true,
            message: 'Webhook processed and distributed',
            agentResponse: result
        });
    } catch (error: any) {
        console.error(`[Agent Hub] Error distributing task:`, error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to distribute task to agent',
            error: error.message
        });
    }
});

export default router;
