'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { formatPrice } from '@/lib/utils';
import { ROOMS } from '@/lib/constants';
import type { Room } from '@/types';

const bookingSchema = z.object({
  check_in: z.string().min(1, 'Required'),
  check_out: z.string().min(1, 'Required'),
  room_id: z.number().min(1, 'Please select a room'),
  guest_name: z.string().min(2, 'Name must be at least 2 characters'),
  guest_email: z.string().email('Invalid email'),
  guest_phone: z.string().min(5, 'Invalid phone'),
  guest_country: z.string().min(2, 'Required'),
  special_requests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  preselectedRoom?: string;
}

export function BookingForm({ preselectedRoom }: BookingFormProps) {
  const t = useTranslations('reservation');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const defaultRoom = preselectedRoom
    ? ROOMS.find(r => r.slug === preselectedRoom)
    : undefined;

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      room_id: defaultRoom?.id || 0,
    },
  });

  const selectedRoom = ROOMS.find(r => r.id === form.watch('room_id'));
  const checkIn = form.watch('check_in');
  const checkOut = form.watch('check_out');
  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;
  const total = selectedRoom && nights
    ? (selectedRoom.price_low || selectedRoom.price_high) * nights
    : 0;

  const onSubmit = async (data: BookingFormData) => {
    setLoading(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Booking failed');
      setStep(4);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {s}
            </div>
            <span className={`ml-2 text-sm hidden sm:inline ${
              step >= s ? 'text-primary font-medium' : 'text-muted-foreground'
            }`}>
              {s === 1 ? t('step_dates') : s === 2 ? t('step_room') : t('step_info')}
            </span>
            {s < 3 && <div className={`w-12 h-0.5 mx-2 ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white border border-border p-6 md:p-8">
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-secondary">{t('select_dates')}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="check_in">{t('check_in')}</Label>
                <Input
                  id="check_in"
                  type="date"
                  {...form.register('check_in')}
                  min={new Date().toISOString().split('T')[0]}
                />
                {form.formState.errors.check_in && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.check_in.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="check_out">{t('check_out')}</Label>
                <Input
                  id="check_out"
                  type="date"
                  {...form.register('check_out')}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                />
                {form.formState.errors.check_out && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.check_out.message}</p>
                )}
              </div>
            </div>
            <Button type="button" variant="primary" onClick={() => setStep(2)} disabled={!checkIn || !checkOut}>
              Continuer
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-secondary">{t('select_room')}</h3>
            <div className="grid gap-4">
              {ROOMS.filter(r => r.id <= 4).map((room) => (
                <label
                  key={room.id}
                  className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                    form.watch('room_id') === room.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      {...form.register('room_id', { valueAsNumber: true })}
                      value={room.id}
                      className="accent-primary"
                    />
                    <div>
                      <p className="font-medium text-secondary">{room.name}</p>
                      <p className="text-xs text-muted-foreground">{room.surface}m² · {room.capacity} pers.</p>
                    </div>
                  </div>
                  <p className="text-accent font-bold">{formatPrice(room.price_low)}/nuit</p>
                </label>
              ))}
            </div>
            <div className="flex gap-4">
              <Button type="button" variant="ghost" onClick={() => setStep(1)}>{t('back', {}) || 'Retour'}</Button>
              <Button type="button" variant="primary" onClick={() => setStep(3)} disabled={!form.watch('room_id')}>
                Continuer
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-secondary">{t('guest_info')}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="guest_name">{t('name')}</Label>
                <Input id="guest_name" {...form.register('guest_name')} />
                {form.formState.errors.guest_name && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.guest_name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="guest_email">{t('email')}</Label>
                <Input id="guest_email" type="email" {...form.register('guest_email')} />
              </div>
              <div>
                <Label htmlFor="guest_phone">{t('phone')}</Label>
                <Input id="guest_phone" type="tel" {...form.register('guest_phone')} />
              </div>
              <div>
                <Label htmlFor="guest_country">{t('country')}</Label>
                <Input id="guest_country" {...form.register('guest_country')} />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="special_requests">{t('requests')}</Label>
                <Textarea id="special_requests" {...form.register('special_requests')} />
              </div>
            </div>

            {selectedRoom && (
              <div className="bg-cream p-4 border border-border">
                <h4 className="font-semibold text-secondary mb-2">{t('summary')}</h4>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <p>{selectedRoom.name} — {nights} {t('nights')}</p>
                  <p className="text-lg font-bold text-accent">{t('total')}: {formatPrice(total)}</p>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button type="button" variant="ghost" onClick={() => setStep(2)}>Retour</Button>
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? '...' : t('pay')}
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="font-serif text-2xl font-semibold text-secondary mb-2">{t('confirm_title')}</h3>
            <p className="text-muted-foreground">{t('confirm_text')}</p>
          </div>
        )}
      </form>
    </div>
  );
}
