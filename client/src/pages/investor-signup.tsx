import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CreditCard, Shield } from "lucide-react";
import { Link } from "wouter";

const investorSignupSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  companyName: z.string().min(2, "Company/Organization name is required"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  address1: z.string().min(5, "Address is required"),
  address2: z.string().optional(),
  pinCode: z.string().min(6, "Pin code must be at least 6 digits"),
  companyCategory: z.string().min(1, "Please select a company category"),
  state: z.string().min(1, "Please select a state"),
  country: z.string().min(1, "Please select a country"),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms and conditions")
});

type InvestorSignupForm = z.infer<typeof investorSignupSchema>;

const companyCategories = [
  "Technology & Software",
  "Healthcare & Medical",
  "Financial Services",
  "Manufacturing",
  "Real Estate",
  "Education",
  "Retail & E-commerce",
  "Energy & Utilities",
  "Transportation & Logistics",
  "Media & Entertainment",
  "Agriculture & Food",
  "Construction",
  "Consulting Services",
  "Other"
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", 
  "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh"
];

const countries = [
  "India", "United States", "United Kingdom", "Canada", "Australia", "Germany", 
  "France", "Japan", "Singapore", "UAE", "Other"
];

export default function InvestorSignup() {
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const form = useForm<InvestorSignupForm>({
    resolver: zodResolver(investorSignupSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      phoneNumber: "",
      address1: "",
      address2: "",
      pinCode: "",
      companyCategory: "",
      state: "",
      country: "",
      agreeToTerms: false
    }
  });

  const onSubmit = (data: InvestorSignupForm) => {
    console.log("Investor signup data:", data);
    // Handle investor signup and payment logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <span className="text-xl sm:text-2xl font-bold text-blue-600">Vision2Submit</span>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link href="/investor-login" className="text-slate-600 hover:text-blue-600 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors">
                Investor Login
              </Link>
              <span className="text-slate-400">|</span>
              <Link href="/login" className="text-slate-600 hover:text-blue-600 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Investor Signup Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Become an Investor</h2>
              <p className="text-slate-600">Join our exclusive investor community</p>
              <div className="mt-3 inline-block bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                ₹1,000 One-time Access Fee
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Full Name</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter your full name"
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Company/Organization Name</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter company name"
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Phone Number</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Enter your phone number"
                          className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="address1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Address 1</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter your address"
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Address 2 (Optional)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Apartment, suite, etc."
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormField
                    control={form.control}
                    name="pinCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Pin Code</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter pin code"
                            className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">State</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white border-slate-300 text-slate-900 focus:border-blue-500 focus:ring-blue-500">
                              <SelectValue placeholder="Select state" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {indianStates.map((state) => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700">Country</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white border-slate-300 text-slate-900 focus:border-blue-500 focus:ring-blue-500">
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {countries.map((country) => (
                              <SelectItem key={country} value={country}>{country}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-600" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="companyCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Company Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white border-slate-300 text-slate-900 focus:border-blue-500 focus:ring-blue-500">
                            <SelectValue placeholder="Select company category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {companyCategories.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agreeToTerms"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-slate-700 text-sm">
                          I agree to the{" "}
                          <Dialog open={isTermsOpen} onOpenChange={setIsTermsOpen}>
                            <DialogTrigger asChild>
                              <button
                                type="button"
                                className="text-blue-600 hover:text-blue-700 underline"
                              >
                                Terms & Conditions
                              </button>
                            </DialogTrigger>
                            <DialogContent className="bg-white max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Investor Terms & Conditions</DialogTitle>
                                <DialogDescription className="text-left space-y-4 mt-4">
                                  <h3 className="font-semibold text-lg">Vision2Submit Investor Portal Agreement</h3>
                                  
                                  <div className="space-y-3">
                                    <p><strong>1. Investor Portal Access Fee</strong></p>
                                    <p className="bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                                      <strong>Payment Agreement:</strong> By proceeding with this registration, I acknowledge and agree to pay a <strong>one-time fee of ₹1,000 (Indian Rupees One Thousand Only)</strong> to Vision2Submit for accessing the investor portal and its exclusive features.
                                    </p>
                                    
                                    <p><strong>2. One-Time Payment</strong></p>
                                    <p>This ₹1,000 fee is a <strong>one-time payment</strong> that grants lifetime access to the investor portal. There are no recurring charges or subscription fees.</p>
                                    
                                    <p><strong>3. Portal Access Benefits</strong></p>
                                    <p>Upon payment, you will gain access to:</p>
                                    <ul className="list-disc list-inside ml-4 space-y-1">
                                      <li>Exclusive startup project listings</li>
                                      <li>Direct communication with entrepreneurs</li>
                                      <li>Investment opportunity analytics</li>
                                      <li>Priority access to new project submissions</li>
                                      <li>Investor networking community</li>
                                    </ul>
                                    
                                    <p><strong>4. Payment Commitment</strong></p>
                                    <p>I understand that by clicking "Pay and Become Partner", I am committing to pay ₹1,000 to Vision2Submit for investor portal access. This payment is processed securely and is non-refundable once access is granted.</p>
                                    
                                    <p><strong>5. Company Authorization</strong></p>
                                    <p>I confirm that I have the authority to make this payment on behalf of my company/organization and that our company is ready to pay ₹1,000 to Vision2Submit for accessing the investor portal.</p>
                                    
                                    <p><strong>6. Platform Usage</strong></p>
                                    <p>Access to the investor portal is subject to our platform usage policies and guidelines. Misuse of the platform may result in account suspension.</p>
                                  </div>
                                </DialogDescription>
                              </DialogHeader>
                            </DialogContent>
                          </Dialog>
                        </FormLabel>
                        <FormMessage className="text-red-600" />
                      </div>
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                  disabled={form.formState.isSubmitting}
                >
                  <CreditCard className="w-5 h-5" />
                  {form.formState.isSubmitting ? "Processing Payment..." : "Pay ₹1,000 and Become Partner"}
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center">
              <p className="text-slate-600 text-sm">
                Already an investor?{" "}
                <Link href="/investor-login" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Login to Investor Portal
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}