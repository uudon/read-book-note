import { Router } from 'express'
import { SearchService } from '../services/searchService'
import { optionalAuth } from '../middleware/auth'
import { successResponse, paginationResponse } from '../utils/response'

const router = Router()
const searchService = new SearchService()

// 搜索笔记
router.get('/', optionalAuth, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await searchService.searchNotes({
      keyword: req.query.keyword as string,
      type: req.query.type as string,
      page: Number(req.query.page) || 1,
      size: Number(req.query.size) || 10,
      userId
    })

    return paginationResponse(res, result.list, result.total, result.page, result.size)
  } catch (error) {
    console.error('Search error:', error)
    throw error
  }
})

// 获取热门搜索
router.get('/hot', async (req, res) => {
  try {
    const result = await searchService.getHotSearch()
    return successResponse(res, result)
  } catch (error) {
    console.error('Get hot search error:', error)
    throw error
  }
})

export default router
