"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Eye, EyeOff } from "lucide-react"
import React, { useState } from "react"
import apiClient, { isAxiosError } from "@/lib/api-client"
import { ApiError, ValidationErrorResponse } from "@/types/api-error"
import { toast } from "@/components/ui/toast"
import { Spinner } from "@/components/ui/spinner"

type ChangePassword = {
  currentPassword: string,
  password: string,
  confirmPassword: string
}

export function ChangePasswordForm() {

  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [data, setData] = useState<ChangePassword>({
    currentPassword: '',
    password: '',
    confirmPassword: ''
  }); 

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const changePassword = async () => {
    
    if(isSubmitting) return

    try {

      setIsSubmitting(true)

      await apiClient.patch("/api/users/me/password", data, {
        headers: {
          "Content-Type": "application/json"
        }
      })

      toast.add({
        type: "success",
        description: "Password Changed Successfully."
      })

      setErrors({})
      setData({
        currentPassword: '',
        password: '',
        confirmPassword: ''
      })

    } catch (error: unknown) {

      if(isAxiosError<ApiError>(error)){

        if(error.status === 422){
          setErrors(error.response?.data.errors ?? {})
          return 
        }

        toast.add({
          type: "error",
          description: error.response?.data.message
        })

        return

      }

      toast.add({
        type: "error",
        description: "Something's wrong."
      })

    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change Password</CardTitle>
        <CardDescription>
          Choose a strong password that you don&apos;t use anywhere else.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-5">
          <Field>
            <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="currentPassword"
                name="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                placeholder="Enter current password"
                value={data.currentPassword}
                onChange={handleChange}
                aria-invalid={errors.currentPassword ? true : false}
              />
              <InputGroupAddon
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                align="inline-end"
                aria-label="Show current password"
                className="cursor-pointer"
              >
                { showCurrentPassword ? <EyeOff /> : <Eye /> }
              </InputGroupAddon>
            </InputGroup>
            { errors.currentPassword && (<FieldError>{errors.currentPassword}</FieldError>) }
          </Field>

          <Field>
            <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="newPassword"
                name="password"
                placeholder="Enter new password"
                type={showPassword ? "text" : "password"}
                value={data.password}
                onChange={handleChange}
                aria-invalid={errors.password ? true : false}
              />
              <InputGroupAddon
                onClick={() => setShowPassword(!showPassword)}
                align="inline-end"
                aria-label="Show new password"
                className="cursor-pointer"
              >
                { showPassword ? <EyeOff /> : <Eye /> }
              </InputGroupAddon>
            </InputGroup>
            { errors.password && (<FieldError>{errors.password}</FieldError>) }
            <FieldDescription>
              Must be at least 8 characters and include a number.
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="confirmPassword">
              Confirm New Password
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Re-enter new password"
                type={showPassword ? "text" : "password"}
                value={data.confirmPassword}
                onChange={handleChange}
              />
            </InputGroup>
          </Field>
        </div>
      </CardContent>

      <CardFooter className="justify-end border-t">
        <Button onClick={changePassword} disabled={isSubmitting} type="button">
          { isSubmitting && <Spinner className="size-3" /> }
          Update Password
        </Button>
      </CardFooter>
    </Card>
  )
}
