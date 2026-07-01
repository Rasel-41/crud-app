import router from '@adonisjs/core/services/router'
import RegistrationsController from '#controllers/registrations_controller'

// 📄 List (Read all)
router.get('/registrations', [RegistrationsController, 'index'])

// ➕ Create form page
router.get('/registrations/create', [RegistrationsController, 'create'])

// 💾 Store new data
router.post('/registrations', [RegistrationsController, 'store'])

// ✏️ Edit form page
router.get('/registrations/:id/edit', [RegistrationsController, 'edit'])

// 🔄 Update data
router.post('/registrations/:id/update', [RegistrationsController, 'update'])

// 🗑️ Delete data
router.get('/registrations/:id/delete', [RegistrationsController, 'destroy'])