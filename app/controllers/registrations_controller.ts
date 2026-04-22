import type { HttpContext } from '@adonisjs/core/http'
import Registration from '#models/registration'

export default class RegistrationsController {

  // SHOW ALL
  async index({ view }: HttpContext) {
    const registrations = await Registration.all()
    return view.render('registrations/index', { registrations })
  }

  // CREATE
  async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'email', 'phone'])

    await Registration.create(data)

    return response.redirect('/registrations')
  }

  // EDIT PAGE
  async edit({ params, view }: HttpContext) {
    const registration = await Registration.findOrFail(params.id)

    return view.render('registrations/edit', { registration })
  }

  // UPDATE
  async update({ params, request, response }: HttpContext) {
    const registration = await Registration.findOrFail(params.id)

    registration.name = request.input('name')
    registration.email = request.input('email')
    registration.phone = request.input('phone')

    await registration.save()

    return response.redirect('/registrations')
  }

  // DELETE
  async destroy({ params, response }: HttpContext) {
    const reg = await Registration.findOrFail(params.id)

    await reg.delete()

    return response.redirect('/registrations')
  }
}