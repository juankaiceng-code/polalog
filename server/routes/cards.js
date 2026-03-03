import { Router } from 'express';
import { supabase } from '../supabase.js';

const router = Router();

// GET /api/cards — Fetch all cards, newest first
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('cards')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform DB snake_case to frontend camelCase
        const cards = data.map(dbCardToFrontend);
        res.json(cards);
    } catch (err) {
        console.error('GET /api/cards error:', err);
        res.status(500).json({ error: err.message });
    }
});

// POST /api/cards — Create a new card
router.post('/', async (req, res) => {
    try {
        const card = req.body;

        const dbCard = {
            image: card.image || null,
            caption: card.caption || '',
            journal: card.journal || '',
            date: card.date || '',
            filter: card.filter || 'Normal',
            has_tape: card.hasTape || false,
            position_x: card.position?.x || 0,
            position_y: card.position?.y || 0,
            scale: card.scale || 1,
            aspect_ratio: card.aspectRatio || 1,
            signature: card.signature || null,
            stickers: card.stickers || [],
            rotation: card.rotation || 0,
        };

        const { data, error } = await supabase
            .from('cards')
            .insert(dbCard)
            .select()
            .single();

        if (error) throw error;

        res.status(201).json(dbCardToFrontend(data));
    } catch (err) {
        console.error('POST /api/cards error:', err);
        res.status(500).json({ error: err.message });
    }
});

// DELETE /api/cards/:id — Delete a card
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabase
            .from('cards')
            .delete()
            .eq('id', id);

        if (error) throw error;

        res.json({ success: true });
    } catch (err) {
        console.error('DELETE /api/cards/:id error:', err);
        res.status(500).json({ error: err.message });
    }
});

// --- Helper: Transform DB row to frontend format ---
function dbCardToFrontend(row) {
    return {
        id: row.id,
        image: row.image,
        caption: row.caption,
        journal: row.journal,
        date: row.date,
        filter: row.filter,
        hasTape: row.has_tape,
        position: { x: row.position_x, y: row.position_y },
        scale: row.scale,
        aspectRatio: row.aspect_ratio,
        signature: row.signature,
        stickers: row.stickers || [],
        rotation: row.rotation,
        createdAt: row.created_at,
    };
}

export default router;
