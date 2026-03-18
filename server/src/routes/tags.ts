import { Router } from 'express'
import { SearchService } from '../services/searchService'
import { successResponse } from '../utils/response'

const router = Router()
const searchService = new SearchService()

// 获取热门标签
router.get('/hot', async (req, res) => {
  try {
    const result = await searchService.getHotTags()
    return successResponse(res, result)
  } catch (error) {
    console.error('Get hot tags error:', error)
    throw error
  }
})

export default router
