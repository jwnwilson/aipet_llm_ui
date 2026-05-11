export interface TrainingModelConfig {
  name: string
  description: string
  base_model: string
  train_data: string
  eval_data: string
  epochs: number
  patience: number
  warmup_ratio: number
  remote_backend: string
  skip_generate: boolean
}

export interface TrainingModel extends TrainingModelConfig {
  id: string
  created_at: string
  updated_at: string
}

export type RunStatus = 'RUNNING' | 'COMPLETED' | 'FAILED' | 'TIMED_OUT' | 'CANCELED' | 'UNKNOWN'

export interface Run {
  workflow_id: string
  run_id: string
  status: RunStatus
  start_time: string | null
  close_time: string | null
}

export interface TriggerResponse {
  workflow_id: string
}
