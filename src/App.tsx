import { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Button,
  Stack,
  Alert,
  Title,
  Text,
  Divider,
} from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import { useForm } from '@mantine/form';

import { FormInput } from './components/FormInput';
import { SectionWrapper } from './components/SectionWrapper';
import type { BookingFormValues } from './types/booking';

export default function App() {
  const [success, setSuccess] = useState(false);

  const form = useForm<BookingFormValues>({
    validateInputOnChange: true,
    validateInputOnBlur: true,

    initialValues: {
      sender: {
        fullName: '',
        mobile: '',
        email: '',
      },
      receiver: {
        fullName: '',
        address: '',
      },
      package: {
        weight: 0,
        ratePerKg: 0,
        totalCost: 0,
      },
    },

    validate: {
      sender: {
        fullName: (v) => (!v ? 'Required' : null),
        mobile: (v) =>
          /^\d{10}$/.test(v) ? null : 'Mobile must be 10 digits',
        email: (v) =>
          v && !/^\S+@\S+$/.test(v) ? 'Invalid email' : null,
      },
      receiver: {
        fullName: (v) => (!v ? 'Required' : null),
        address: (v) => (!v ? 'Required' : null),
      },
      package: {
        weight: (v) => (v > 0 ? null : 'Must be greater than 0'),
        ratePerKg: (v) => (v > 0 ? null : 'Required'),
      },
    },
  });

  /* Auto-calculate total cost */
  useEffect(() => {
    const { weight, ratePerKg } = form.values.package;
    form.setFieldValue(
      'package.totalCost',
      weight > 0 && ratePerKg > 0 ? weight * ratePerKg : 0
    );
  }, [form.values.package.weight, form.values.package.ratePerKg]);

  const handleSubmit = (values: BookingFormValues) => {
    console.log('Final Booking JSON:', values);
    setSuccess(true);
    form.reset();

    // auto hide alert after 5 seconds
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <Box
      style={{
        backgroundImage: 'url(/bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay Alert */}
      {success && (
        <Alert
          icon={<IconCheck size={18} />}
          color="green"
          withCloseButton
          onClose={() => setSuccess(false)}
          style={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 1000,
            width: 320,
          }}
        >
          Booking Successful
        </Alert>
      )}

      {/* Page wrapper */}
      <Box
        style={{
          minHeight: '100vh',
          width: '100%',
          paddingTop: 40,
        }}
      >
        {/* Centered form container */}
        <Box
          mt="md"
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            paddingInline: 16,
          }}
        >
          <Stack mt="md">
            {/* Page Heading */}
            <Box>
              <Title order={2} fw={600}>
                New Booking Entry
              </Title>
              <Text size="sm" c="dimmed">
                Enter shipment details to create a new booking
              </Text>
              <Divider mt="sm" />
            </Box>

            <form onSubmit={form.onSubmit(handleSubmit)}>
              {/* Sender & Receiver */}
              <Grid align="stretch" mb="md">
                <Grid.Col span={{ base: 12, md: 6 }} style={{ display: 'flex' }}>
                  <SectionWrapper title="Sender Details" style={{ flex: 1 }}>
                    <FormInput
                      label="Full Name"
                      form={form}
                      path="sender.fullName"
                      withAsterisk
                    />
                    <FormInput
                      label="Mobile Number"
                      form={form}
                      path="sender.mobile"
                      withAsterisk
                    />
                    <FormInput
                      label="Email"
                      form={form}
                      path="sender.email"
                      withAsterisk
                    />
                  </SectionWrapper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 6 }} style={{ display: 'flex' }}>
                  <SectionWrapper title="Receiver Details" style={{ flex: 1 }}>
                    <FormInput
                      label="Full Name"
                      form={form}
                      path="receiver.fullName"
                      withAsterisk
                    />
                    <FormInput
                      label="Full Address"
                      form={form}
                      path="receiver.address"
                      type="textarea"
                      withAsterisk
                    />
                  </SectionWrapper>
                </Grid.Col>
              </Grid>

              {/* Package */}
              <SectionWrapper title="Package Details">
                <Grid mt="md">
                  <Grid.Col span={{ base: 12, md: 4 }}>
                    <FormInput
                      label="Weight (kg)"
                      form={form}
                      path="package.weight"
                      type="number"
                      withAsterisk
                    />
                  </Grid.Col>

                  <Grid.Col span={{ base: 12, md: 4 }}>
                    <FormInput
                      label="Rate per kg (INR)"
                      form={form}
                      path="package.ratePerKg"
                      type="number"
                      withAsterisk
                    />
                  </Grid.Col>

                  <Grid.Col span={{ base: 12, md: 4 }}>
                    <FormInput
                      label="Total Shipping Cost"
                      form={form}
                      path="package.totalCost"
                      type="number"
                      disabled
                    />
                  </Grid.Col>
                </Grid>
              </SectionWrapper>

              <Button
                my="md"
                type="submit"
                fullWidth
                disabled={!form.isValid()}
              >
                Submit Booking
              </Button>
            </form>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
