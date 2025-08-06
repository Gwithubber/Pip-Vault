import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/middleware'
import { createClient } from 'npm:@supabase/supabase-js@2'

const app = new Hono()

// Enable CORS for all routes
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

// Add logging
app.use('*', logger(console.log))

// Create Supabase client with service role key for admin operations
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

// Admin account creation endpoint
app.post('/make-server-ff0e37e7/create-admin', async (c) => {
  try {
    const { email, password } = await c.req.json()
    
    console.log('Creating admin account for:', email)
    
    // Validate admin credentials
    if (email !== 'mosadaboss24@gmail.com' || password !== '20080827@Mosa') {
      return c.json({ error: 'Invalid admin credentials' }, 403)
    }
    
    // Create admin user with email confirmation bypassed
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        full_name: 'Pip-Vault Admin',
        is_admin: true
      },
      // Automatically confirm the email since an email server hasn't been configured
      email_confirm: true
    })
    
    if (error) {
      console.error('Admin creation error:', error)
      return c.json({ error: error.message }, 400)
    }
    
    console.log('Admin account created successfully:', data.user?.email)
    return c.json({ 
      success: true, 
      user: data.user,
      message: 'Admin account created successfully' 
    })
    
  } catch (error) {
    console.error('Server error creating admin:', error)
    return c.json({ error: 'Failed to create admin account' }, 500)
  }
})

// Health check endpoint
app.get('/make-server-ff0e37e7/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Default route
app.get('/', (c) => {
  return c.json({ message: 'Pip-Vault Server API' })
})

export default {
  fetch: app.fetch,
}

// Start the server
Deno.serve(app.fetch)