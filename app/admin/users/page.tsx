'use client'

import React, { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import { useAdminUsers, useUpdateUserStatus } from '@/app/lib/hooks'
import type { UserItem } from '@/app/lib/api/types'
import { Visibility } from '@mui/icons-material'

export default function AdminUsersPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [role, setRole] = useState<string>(searchParams.get('role') || '')
  const [isActive, setIsActive] = useState<string>(
    searchParams.get('isActive') || '',
  )

  const {
    data: usersData,
    isLoading,
    error,
  } = useAdminUsers({
    page,
    limit,
    search: search || undefined,
    role: (role as any) || undefined,
    isActive: isActive ? isActive === 'true' : undefined,
  })

  const { mutate: updateStatus, isPending: isUpdating } = useUpdateUserStatus()

  const handleStatusToggle = (userId: string, currentStatus: boolean) => {
    updateStatus(
      {
        id: userId,
        data: {
          isActive: !currentStatus,
        },
      },
      {
        onSuccess: () => {
          // Success toast would go here
        },
      },
    )
  }

  const columns: DataTableColumn<UserItem>[] = [
    {
      id: 'name',
      label: 'Name',
      render: user => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{user.name}</p>
          <p className="text-sm text-[#6B7280]">{user.email}</p>
        </div>
      ),
    },
    {
      id: 'role',
      label: 'Role',
      render: user => (
        <span className="capitalize text-[#4B5563]">{user.role}</span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: user => (
        <StatusBadge status={user.isActive ? 'active' : 'inactive'} />
      ),
    },
    {
      id: 'createdAt',
      label: 'Joined',
      render: user => (
        <span className="text-sm text-[#6B7280]">
          {new Date(user.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: user => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => router.push(`/admin/users/${user.id}`)}
            className="gap-2 text-xs"
          >
            <Visibility className="h-4 w-4" />
            View
          </Button>
          <Button
            variant={user.isActive ? 'secondary' : 'primary'}
            onClick={() => handleStatusToggle(user.id, user.isActive)}
            disabled={isUpdating}
            className="text-xs"
          >
            {user.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ]

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Users" subtitle="Manage platform users" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load users. Please try again.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Users"
        subtitle="Manage all platform users and their access"
      />

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            label="Search"
            placeholder="Name or email"
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
          <Select
            label="Role"
            value={role}
            onChange={value => {
              setRole(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Roles' },
              { value: 'traveller', label: 'Traveller' },
              { value: 'operator', label: 'Operator' },
              { value: 'admin', label: 'Admin' },
            ]}
          />
          <Select
            label="Status"
            value={isActive}
            onChange={value => {
              setIsActive(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'true', label: 'Active' },
              { value: 'false', label: 'Inactive' },
            ]}
          />
          <Select
            label="Per Page"
            value={limit.toString()}
            onChange={value => {
              setLimit(parseInt(value))
              setPage(1)
            }}
            options={[
              { value: '10', label: '10' },
              { value: '25', label: '25' },
              { value: '50', label: '50' },
            ]}
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={usersData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>
    </div>
  )
}
