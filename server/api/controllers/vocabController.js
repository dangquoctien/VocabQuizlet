const mongoose = require('mongoose')
const Vocab = require('../models/vocabModel')

// Get all vocabularies, sorted by newest first
const viewAllVocabs = async (req, res) => {
   try {
      const vocabs = await Vocab.find().sort({ _id: -1 })
      return res.status(200).json(vocabs)
   } catch (err) {
      console.error('viewAllVocabs error:', err)
      return res.status(500).json({ error: 'Server error' })
   }
}

// Create a new vocabulary entry
const createVocab = async (req, res) => {
   try {
      const vocab = new Vocab(req.body)
      await vocab.save()
      return res.status(201).json(vocab)
   } catch (err) {
      console.error('createVocab error:', err)
      return res.status(400).json({ error: err.message ?? 'Invalid data' })
   }
}

// Get a single vocabulary by its id
const viewVocabById = async (req, res) => {
   try {
      const { id } = req.params
      if (!mongoose.isValidObjectId(id)) {
         return res.status(400).json({ error: 'Invalid id' })
      }
      const vocab = await Vocab.findById(id)
      if (!vocab) {
         return res.status(404).json({ error: 'Vocab not found' })
      }
      return res.status(200).json(vocab)
   } catch (err) {
      console.error('viewVocabById error:', err)
      return res.status(500).json({ error: 'Server error' })
   }
}

// Update a vocabulary by its id
const updateVocab = async (req, res) => {
   try {
      const { id } = req.params
      if (!mongoose.isValidObjectId(id)) {
         return res.status(400).json({ error: 'Invalid id' })
      }
      const vocab = await Vocab.findByIdAndUpdate(id, req.body, {
         new: true,
         runValidators: true,
      })
      if (!vocab) {
         return res.status(404).json({ error: 'Vocab not found' })
      }
      return res.status(200).json(vocab)
   } catch (err) {
      console.error('updateVocab error:', err)
      return res.status(400).json({ error: err.message ?? 'Invalid data' })
   }
}

// Delete a vocabulary by its id
const deleteVocab = async (req, res) => {
   try {
      const { id } = req.params
      if (!mongoose.isValidObjectId(id)) {
         return res.status(400).json({ error: 'Invalid id' })
      }
      const vocab = await Vocab.findByIdAndDelete(id)
      if (!vocab) {
         return res.status(404).json({ error: 'Vocab not found' })
      }
      return res.status(200).json({ message: 'Deleted', vocab })
   } catch (err) {
      console.error('deleteVocab error:', err)
      return res.status(500).json({ error: 'Server error' })
   }
}

// Export all controller functions for use in routes
module.exports = {
   viewAllVocabs,
   viewVocabById,
   createVocab,
   updateVocab,
   deleteVocab,
}
