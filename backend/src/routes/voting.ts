import express, { Response } from "express";
import db from "../models/database";
import {
  authenticateToken,
  requireAdmin,
  AuthRequest,
} from "../middleware/auth";

const router = express.Router();

// Get all voting cards
router.get("/cards", authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        vc.*,
        u.email as creator_email,
        (SELECT COUNT(*) FROM votes WHERE voting_card_id = vc.id AND vote_type = 'agree') as agree_count,
        (SELECT COUNT(*) FROM votes WHERE voting_card_id = vc.id AND vote_type = 'neutral') as neutral_count,
        (SELECT COUNT(*) FROM votes WHERE voting_card_id = vc.id AND vote_type = 'disagree') as disagree_count,
        (SELECT COUNT(*) FROM votes WHERE voting_card_id = vc.id) as total_votes
      FROM voting_cards vc
      JOIN users u ON vc.created_by = u.id
      ORDER BY vc.created_at DESC
    `);
    const cards = stmt.all();
    res.json(cards);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch voting cards" });
  }
});

// Get single voting card with all votes
router.get(
  "/cards/:id",
  authenticateToken,
  (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;

      const cardStmt = db.prepare(`
      SELECT 
        vc.*,
        u.email as creator_email
      FROM voting_cards vc
      JOIN users u ON vc.created_by = u.id
      WHERE vc.id = ?
    `);
      const card = cardStmt.get(id);

      if (!card) {
        return res.status(404).json({ error: "Voting card not found" });
      }

      const votesStmt = db.prepare(`
      SELECT 
        v.*,
        u.email as user_email
      FROM votes v
      JOIN users u ON v.user_id = u.id
      WHERE v.voting_card_id = ?
      ORDER BY v.created_at DESC
    `);
      const votes = votesStmt.all(id);

      res.json({ ...card, votes });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch voting card" });
    }
  }
);

// Create voting card (admin only)
router.post(
  "/cards",
  authenticateToken,
  requireAdmin,
  (req: AuthRequest, res: Response) => {
    try {
      const { category, title, description } = req.body;

      if (!category || !title || !description) {
        return res
          .status(400)
          .json({ error: "Category, title, and description required" });
      }

      const stmt = db.prepare(
        "INSERT INTO voting_cards (category, title, description, created_by) VALUES (?, ?, ?, ?)"
      );
      const result = stmt.run(category, title, description, req.user!.id);

      res.status(201).json({
        message: "Voting card created successfully",
        id: result.lastInsertRowid,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to create voting card" });
    }
  }
);

// Submit or update vote
router.post(
  "/cards/:id/vote",
  authenticateToken,
  (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const { vote_type, comment } = req.body;

      if (!vote_type || !["agree", "neutral", "disagree"].includes(vote_type)) {
        return res.status(400).json({ error: "Invalid vote type" });
      }

      // Check if card exists
      const cardStmt = db.prepare("SELECT id FROM voting_cards WHERE id = ?");
      const card = cardStmt.get(id);
      if (!card) {
        return res.status(404).json({ error: "Voting card not found" });
      }

      // Insert or update vote
      const stmt = db.prepare(`
      INSERT INTO votes (voting_card_id, user_id, vote_type, comment)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(voting_card_id, user_id) 
      DO UPDATE SET vote_type = ?, comment = ?, created_at = CURRENT_TIMESTAMP
    `);
      stmt.run(
        id,
        req.user!.id,
        vote_type,
        comment || null,
        vote_type,
        comment || null
      );

      res.json({ message: "Vote submitted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to submit vote" });
    }
  }
);

// Get user's vote for a card
router.get(
  "/cards/:id/my-vote",
  authenticateToken,
  (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const stmt = db.prepare(
        "SELECT * FROM votes WHERE voting_card_id = ? AND user_id = ?"
      );
      const vote = stmt.get(id, req.user!.id);
      res.json(vote || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vote" });
    }
  }
);

export default router;
