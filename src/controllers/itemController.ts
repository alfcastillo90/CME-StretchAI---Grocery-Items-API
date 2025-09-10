import { Response } from 'express';
import { db } from '../database/connection';
import { AuthenticatedRequest, CreateItemRequest, UpdateItemRequest } from '../types';

export const createItem = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, quantity, store }: CreateItemRequest = req.body;
    const userId = req.user!.userId;

    const [item] = await db('grocery_items')
      .insert({
        user_id: userId,
        name,
        quantity,
        store
      })
      .returning('*');

    res.status(201).json({
      message: 'Item created successfully',
      item
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getItems = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const items = await db('grocery_items')
      .where({ user_id: userId })
      .orderBy('created_at', 'desc');

    res.json({
      message: 'Items retrieved successfully',
      items
    });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateItem = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates: UpdateItemRequest = req.body;
    const userId = req.user!.userId;

    // First check if item exists at all
    const itemExists = await db('grocery_items')
      .where({ id })
      .first();

    if (!itemExists) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Then check if item belongs to user
    if (itemExists.user_id !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const [updatedItem] = await db('grocery_items')
      .where({ id, user_id: userId })
      .update(updates)
      .returning('*');

    res.json({
      message: 'Item updated successfully',
      item: updatedItem
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteItem = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    // First check if item exists at all
    const itemExists = await db('grocery_items')
      .where({ id })
      .first();

    if (!itemExists) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Then check if item belongs to user
    if (itemExists.user_id !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    await db('grocery_items')
      .where({ id, user_id: userId })
      .del();

    res.json({
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
