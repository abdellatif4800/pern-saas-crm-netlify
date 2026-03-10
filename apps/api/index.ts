import express, { Request, Response } from 'express';
import { PrismaClient } from '@repo/db-config/generated/prisma';

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

// Mock middleware to simulate authenticated user
// In a real app, this would come from a JWT middleware
app.use((req: any, res, next) => {
  req.user = {
    id: 'user-id-123',
    tenantId: 'tenant-id-456',
    role: 'ADMIN', // or 'EMPLOYEE'
  };
  next();
});

/**
 * Step 2: Express API Controllers
 */

// GET /api/workspace/leads
app.get('/api/workspace/leads', async (req: any, res: Response) => {
  const { tenantId, role, id: userId } = req.user;

  try {
    const leads = await prisma.lead.findMany({
      where: {
        tenantId,
        // If employee, only see their own. If admin, see all.
        ...(role === 'EMPLOYEE' ? { assignedToId: userId } : {}),
      },
      include: {
        assignedTo: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// GET /api/workspace/deals
app.get('/api/workspace/deals', async (req: any, res: Response) => {
  const { tenantId, role, id: userId } = req.user;

  try {
    const deals = await prisma.deal.findMany({
      where: {
        tenantId,
        ...(role === 'EMPLOYEE' ? { assignedToId: userId } : {}),
      },
      include: {
        assignedTo: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch deals' });
  }
});

// POST /api/workspace/reassign
app.post('/api/workspace/reassign', async (req: any, res: Response) => {
  const { role, tenantId } = req.user;
  const { recordId, recordType, newUserId } = req.body;

  // 1. Role Authorization
  if (role !== 'ADMIN') {
    return res.status(403).json({ error: 'Unauthorized: Only admins can reassign records' });
  }

  try {
    // 2. Multi-tenant validation: ensure the target user belongs to the same tenant
    const targetUser = await prisma.user.findFirst({
      where: { id: newUserId, tenantId }
    });

    if (!targetUser) {
      return res.status(400).json({ error: 'Target user not found in this tenant' });
    }

    // 3. Execute update based on type
    if (recordType === 'lead') {
      await prisma.lead.update({
        where: { id: recordId, tenantId },
        data: { assignedToId: newUserId },
      });
    } else if (recordType === 'deal') {
      await prisma.deal.update({
        where: { id: recordId, tenantId },
        data: { assignedToId: newUserId },
      });
    } else {
      return res.status(400).json({ error: 'Invalid record type' });
    }

    res.json({ success: true, message: `Successfully reassigned ${recordType}` });
  } catch (error) {
    res.status(500).json({ error: 'Reassignment failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
