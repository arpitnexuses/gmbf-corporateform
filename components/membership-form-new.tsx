"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const industries = [
  "Accounting & Auditing",
  "Advertising",
  "Agriculture",
  "Architects",
  "Automobiles",
  "Aviation",
  "Banking",
  "Building Contracting",
  "Building Materials",
  "Beauty Parlor",
  "Business Consultant",
  "Business Set-Up Services",
  "Chemicals Trading",
  "Corporate Gifts / Promotion items",
  "Commodities Trading",
  "Design & Fit Out",
  "Education",
  "Engineering Consultants",
  "Engineering Services",
  "Financial Advisory",
  "Facilities Management",
  "Fashion Design",
  "FMCG Products Trading",
  "Food Processing",
  "Foodstuff Trading",
  "Food & Beverages / Restaurants",
  "Freelancer",
  "Garments / Textiles",
  "General Trading",
  "Healthcare",
  "HR Consulting",
  "Homemaker",
  "Hospitality",
  "Industrial Automation",
  "Insurance",
  "Insurance Broker",
  "Investments",
  "IT Consulting – Hardware",
  "IT Consulting – Software & Solutions",
  "Legal",
  "Management Consulting",
  "Manpower Supply",
  "Manufacturing",
  "Marketing / Brand Consulting",
  "Media",
  "Moving & Relocation Services",
  "Oil & Gas Products",
  "Oil & Gas Services",
  "Outsourcing",
  "Precious Metals Trading",
  "Pharmaceuticals",
  "Quality Consulting / Certifications",
  "Recruitment Services",
  "Real Estate Development",
  "Real Estate Broker",
  "Retail",
  "Shipping",
  "Software Development",
  "Sports",
  "Start-up",
  "Student",
  "Trade Finance",
  "Transportation",
  "Training & Development",
  "Travel & Tourism",
  "Telecom",
  "Valuation Services",
  "Other",
]

function IndustrySelect({ id, value, onChange }: { id: string; value?: string; onChange?: (value: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
        <SelectValue placeholder="Select Industry" />
      </SelectTrigger>
      <SelectContent>
        {industries.map((industry) => (
          <SelectItem key={industry} value={industry}>
            {industry}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function MembershipForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const handleSubmit = async (formData: any) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setSubmitMessage('')

    try {
      const response = await fetch('/api/membership', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage(result.message)
        // Reset form after successful submission
        setTimeout(() => {
          setSubmitStatus('idle')
          setSubmitMessage('')
        }, 5000)
      } else {
        setSubmitStatus('error')
        setSubmitMessage(result.error || 'Failed to submit application')
      }
    } catch (error) {
      setSubmitStatus('error')
      setSubmitMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
          ✅ {submitMessage}
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          ❌ {submitMessage}
        </div>
      )}

      <CorporateMembershipForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />

      <div className="text-center mt-8 text-sm text-gray-700">
        {"For any enquiries and special membership for select few Students, please write to "}
        <a href="mailto:membership@gmbfglobal.com" className="text-blue-600 hover:underline">
          membership@gmbfglobal.com
        </a>
      </div>
    </div>
  )
}

function CorporateMembershipForm({
  onSubmit,
  isSubmitting,
}: {
  onSubmit: (formData: any) => void
  isSubmitting: boolean
}) {
  const [formData, setFormData] = useState({
    // Primary Member
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    dob: '',
    workStatus: '',
    address: '',
    companyName: '',
    primaryIndustry: '',
    primaryIndustryOther: '',
    passportUpload: null as File | null,
    getPlatform: '',
    helpCommunity: '',
    
    // Member 2
    member2FirstName: '',
    member2LastName: '',
    member2Phone: '',
    member2Email: '',
    member2Dob: '',
    member2WorkStatus: '',
    member2Address: '',
    member2CompanyName: '',
    member2PrimaryIndustry: '',
    member2PrimaryIndustryOther: '',
    member2PassportUpload: null as File | null,
    member2GetPlatform: '',
    member2HelpCommunity: '',
    
    // Member 3
    member3FirstName: '',
    member3LastName: '',
    member3Phone: '',
    member3Email: '',
    member3Dob: '',
    member3WorkStatus: '',
    member3Address: '',
    member3CompanyName: '',
    member3PrimaryIndustry: '',
    member3PrimaryIndustryOther: '',
    member3PassportUpload: null as File | null,
    member3GetPlatform: '',
    member3HelpCommunity: '',
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileChange = (field: string, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: file
    }))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleFormSubmit} className="bg-white p-8 space-y-8">
      {/* Primary Member Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">Primary Member</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-gray-600 text-sm">
              First Name <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="firstName" 
              required
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-gray-600 text-sm">
              Last Name <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="lastName" 
              required
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-gray-600 text-sm">
              Phone <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="phone" 
              type="tel" 
              required
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-600 text-sm">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="email" 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dob" className="text-gray-600 text-sm">
              DOB
            </Label>
            <Input
              id="dob"
              type="date"
              placeholder="dd / mm / yyyy"
              value={formData.dob}
              onChange={(e) => handleInputChange('dob', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="workStatus" className="text-gray-600 text-sm">
              Select Work Status
            </Label>
            <Select value={formData.workStatus} onValueChange={(value) => handleInputChange('workStatus', value)}>
              <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
                <SelectValue placeholder="Select Work Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="self-employed">Self Employed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="text-gray-600 text-sm">
              Address
            </Label>
            <Input 
              id="address" 
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-gray-600 text-sm">
              Company Name
            </Label>
            <Input 
              id="companyName" 
              value={formData.companyName}
              onChange={(e) => handleInputChange('companyName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="primaryIndustry" className="text-gray-600 text-sm">
              Your Primary Industry
            </Label>
            <IndustrySelect 
              id="primaryIndustry" 
              value={formData.primaryIndustry}
              onChange={(value) => handleInputChange('primaryIndustry', value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="primaryIndustryOther" className="text-gray-600 text-sm">
            Primary Industry (If other than listed above)
          </Label>
          <Input
            id="primaryIndustryOther"
            placeholder="Type Industry Here"
            value={formData.primaryIndustryOther}
            onChange={(e) => handleInputChange('primaryIndustryOther', e.target.value)}
            className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="passportUpload" className="text-gray-600 text-sm">
              {"Upload – Passport Size Photos"}
            </Label>
            <div className="flex items-center gap-2">
              <Input 
                id="passportUpload" 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleFileChange('passportUpload', file);
                }}
              />
              <label
                htmlFor="passportUpload"
                className="cursor-pointer px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200"
              >
                Browse...
              </label>
              <span className="text-sm text-gray-600">
                {formData.passportUpload ? formData.passportUpload.name : 'No files selected.'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="getPlatform" className="text-gray-600 text-sm">
              What would you like to get from this Platform
            </Label>
            <Textarea
              id="getPlatform"
              rows={4}
              value={formData.getPlatform}
              onChange={(e) => handleInputChange('getPlatform', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="helpCommunity" className="text-gray-600 text-sm">
              How would you like to help the GMBF Global community
            </Label>
            <Textarea
              id="helpCommunity"
              rows={4}
              value={formData.helpCommunity}
              onChange={(e) => handleInputChange('helpCommunity', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Corporate Member 2 Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">Corporate Member 2</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2FirstName" className="text-gray-600 text-sm">
              First Name
            </Label>
            <Input 
              id="member2FirstName" 
              value={formData.member2FirstName}
              onChange={(e) => handleInputChange('member2FirstName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2LastName" className="text-gray-600 text-sm">
              Last Name
            </Label>
            <Input 
              id="member2LastName" 
              value={formData.member2LastName}
              onChange={(e) => handleInputChange('member2LastName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2Phone" className="text-gray-600 text-sm">
              Phone
            </Label>
            <Input
              id="member2Phone"
              type="tel"
              value={formData.member2Phone}
              onChange={(e) => handleInputChange('member2Phone', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2Email" className="text-gray-600 text-sm">
              Email
            </Label>
            <Input
              id="member2Email"
              type="email"
              value={formData.member2Email}
              onChange={(e) => handleInputChange('member2Email', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2Dob" className="text-gray-600 text-sm">
              DOB
            </Label>
            <Input
              id="member2Dob"
              type="date"
              placeholder="dd / mm / yyyy"
              value={formData.member2Dob}
              onChange={(e) => handleInputChange('member2Dob', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2WorkStatus" className="text-gray-600 text-sm">
              Select Work Status
            </Label>
            <Select value={formData.member2WorkStatus} onValueChange={(value) => handleInputChange('member2WorkStatus', value)}>
              <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
                <SelectValue placeholder="Select Work Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="self-employed">Self Employed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2Address" className="text-gray-600 text-sm">
              Address
            </Label>
            <Input 
              id="member2Address" 
              value={formData.member2Address}
              onChange={(e) => handleInputChange('member2Address', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2CompanyName" className="text-gray-600 text-sm">
              Company Name
            </Label>
            <Input 
              id="member2CompanyName" 
              value={formData.member2CompanyName}
              onChange={(e) => handleInputChange('member2CompanyName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2PrimaryIndustry" className="text-gray-600 text-sm">
              Your Primary Industry
            </Label>
            <IndustrySelect 
              id="member2PrimaryIndustry" 
              value={formData.member2PrimaryIndustry}
              onChange={(value) => handleInputChange('member2PrimaryIndustry', value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="member2PrimaryIndustryOther" className="text-gray-600 text-sm">
            Primary Industry (If other than listed above)
          </Label>
          <Input
            id="member2PrimaryIndustryOther"
            placeholder="Type Industry Here"
            value={formData.member2PrimaryIndustryOther}
            onChange={(e) => handleInputChange('member2PrimaryIndustryOther', e.target.value)}
            className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2PassportUpload" className="text-gray-600 text-sm">
              {"Upload – Passport Size Photos"}
            </Label>
            <div className="flex items-center gap-2">
              <Input 
                id="member2PassportUpload" 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleFileChange('member2PassportUpload', file);
                }}
              />
              <label
                htmlFor="member2PassportUpload"
                className="cursor-pointer px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200"
              >
                Browse...
              </label>
              <span className="text-sm text-gray-600">
                {formData.member2PassportUpload ? formData.member2PassportUpload.name : 'No files selected.'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member2GetPlatform" className="text-gray-600 text-sm">
              What would you like to get from this Platform
            </Label>
            <Textarea
              id="member2GetPlatform"
              rows={4}
              value={formData.member2GetPlatform}
              onChange={(e) => handleInputChange('member2GetPlatform', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member2HelpCommunity" className="text-gray-600 text-sm">
              How would you like to help the GMBF Global community
            </Label>
            <Textarea
              id="member2HelpCommunity"
              rows={4}
              value={formData.member2HelpCommunity}
              onChange={(e) => handleInputChange('member2HelpCommunity', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Corporate Member 3 Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">Corporate Member 3</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3FirstName" className="text-gray-600 text-sm">
              First Name
            </Label>
            <Input 
              id="member3FirstName" 
              value={formData.member3FirstName}
              onChange={(e) => handleInputChange('member3FirstName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3LastName" className="text-gray-600 text-sm">
              Last Name
            </Label>
            <Input 
              id="member3LastName" 
              value={formData.member3LastName}
              onChange={(e) => handleInputChange('member3LastName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3Phone" className="text-gray-600 text-sm">
              Phone
            </Label>
            <Input
              id="member3Phone"
              type="tel"
              value={formData.member3Phone}
              onChange={(e) => handleInputChange('member3Phone', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3Email" className="text-gray-600 text-sm">
              Email
            </Label>
            <Input
              id="member3Email"
              type="email"
              value={formData.member3Email}
              onChange={(e) => handleInputChange('member3Email', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3Dob" className="text-gray-600 text-sm">
              DOB
            </Label>
            <Input
              id="member3Dob"
              type="date"
              placeholder="dd / mm / yyyy"
              value={formData.member3Dob}
              onChange={(e) => handleInputChange('member3Dob', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3WorkStatus" className="text-gray-600 text-sm">
              Select Work Status
            </Label>
            <Select value={formData.member3WorkStatus} onValueChange={(value) => handleInputChange('member3WorkStatus', value)}>
              <SelectTrigger className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0">
                <SelectValue placeholder="Select Work Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="self-employed">Self Employed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3Address" className="text-gray-600 text-sm">
              Address
            </Label>
            <Input 
              id="member3Address" 
              value={formData.member3Address}
              onChange={(e) => handleInputChange('member3Address', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3CompanyName" className="text-gray-600 text-sm">
              Company Name
            </Label>
            <Input 
              id="member3CompanyName" 
              value={formData.member3CompanyName}
              onChange={(e) => handleInputChange('member3CompanyName', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3PrimaryIndustry" className="text-gray-600 text-sm">
              Your Primary Industry
            </Label>
            <IndustrySelect 
              id="member3PrimaryIndustry" 
              value={formData.member3PrimaryIndustry}
              onChange={(value) => handleInputChange('member3PrimaryIndustry', value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="member3PrimaryIndustryOther" className="text-gray-600 text-sm">
            Primary Industry (If other than listed above)
          </Label>
          <Input
            id="member3PrimaryIndustryOther"
            placeholder="Type Industry Here"
            value={formData.member3PrimaryIndustryOther}
            onChange={(e) => handleInputChange('member3PrimaryIndustryOther', e.target.value)}
            className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3PassportUpload" className="text-gray-600 text-sm">
              {"Upload – Passport Size Photos"}
            </Label>
            <div className="flex items-center gap-2">
              <Input 
                id="member3PassportUpload" 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleFileChange('member3PassportUpload', file);
                }}
              />
              <label
                htmlFor="member3PassportUpload"
                className="cursor-pointer px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-200"
              >
                Browse...
              </label>
              <span className="text-sm text-gray-600">
                {formData.member3PassportUpload ? formData.member3PassportUpload.name : 'No files selected.'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="member3GetPlatform" className="text-gray-600 text-sm">
              What would you like to get from this Platform
            </Label>
            <Textarea
              id="member3GetPlatform"
              rows={4}
              value={formData.member3GetPlatform}
              onChange={(e) => handleInputChange('member3GetPlatform', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="member3HelpCommunity" className="text-gray-600 text-sm">
              How would you like to help the GMBF Global community
            </Label>
            <Textarea
              id="member3HelpCommunity"
              rows={4}
              value={formData.member3HelpCommunity}
              onChange={(e) => handleInputChange('member3HelpCommunity', e.target.value)}
              className="bg-gray-100 border-gray-300 focus:border-gray-400 focus:ring-0 resize-none"
            />
          </div>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#3755A5] hover:bg-[#4fb86a] text-white py-6 text-lg font-normal rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Send'}
      </Button>
    </form>
  )
}
