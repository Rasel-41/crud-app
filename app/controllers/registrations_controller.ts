import type { HttpContext } from '@adonisjs/core/http'
import Registration from '#models/registration'

export default class RegistrationsController {

  // READ (list)
  async index({ view }: HttpContext) {
    const registrations = await Registration.all()
    return view.render('registrations/index', { registrations })
  }

  // CREATE FORM
  async create({ view }: HttpContext) {
    return view.render('registrations/create')
  }

  // STORE (create data)
  async store({ request, response }: HttpContext) {
    await Registration.create(request.only(['name', 'email', 'phone']))
    return response.redirect('/registrations')
  }

  // EDIT FORM
  async edit({ params, view }: HttpContext) {
    const registration = await Registration.find(params.id)
    return view.render('registrations/edit', { registration })
  }

  // UPDATE
  async update({ params, request, response }: HttpContext) {
    const registration = await Registration.find(params.id)

    if (!registration) {
      return response.redirect('/registrations')
    }

    registration.merge(request.only(['name', 'email', 'phone']))
    await registration.save()

    return response.redirect('/registrations')
  }

  // DELETE
  async destroy({ params, response }: HttpContext) {
    const registration = await Registration.find(params.id)

    if (registration) {
      await registration.delete()
    }

    return response.redirect('/registrations')
  }
}