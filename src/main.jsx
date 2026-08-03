/*
 * Copyright (c) 2026 2259top-wq
 * All Rights Reserved.
 *
 * This software is the confidential and proprietary information of 2259top-wq.
 * You shall not disclose such Confidential Information and shall use it only in
 * accordance with the terms of the license agreement you entered into with 2259top-wq.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
