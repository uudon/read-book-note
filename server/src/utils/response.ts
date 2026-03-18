import type { ApiResponse } from '../types'
import { Response } from 'express'

export const successResponse = <T>(res: Response, data: T, message = 'success') => {
  return res.json({
    code: 0,
    message,
    data
  } as ApiResponse<T>)
}

export const errorResponse = (res: Response, code: number, message: string) => {
  return res.json({
    code,
    message,
    data: null
  } as ApiResponse)
}

export const paginationResponse = <T>(
  res: Response,
  list: T[],
  total: number,
  page: number,
  size: number
) => {
  return successResponse(res, {
    list,
    total,
    page,
    size,
    hasMore: page * size < total
  })
}
