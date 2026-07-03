"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  Landmark,
  PackageCheck,
  PhoneCall,
  ReceiptText,
  Save,
  ShieldCheck,
  TriangleAlert,
  Upload,
  UserRound,
  WalletCards,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loanProducts } from "@/lib/mock-data";
import {
  cn,
  formatCurrency,
  getInitials,
} from "@/lib/utils";

const formSteps = [
  "Customer Type",
  "Applicant Details",
  "Loan Request",
  "Income / Business Information",
  "Banking Details",
  "Required Documents",
] as const;

const customerTypeOptions = [
  {
    id: "Government Employee",
    title: "Government Employee",
    description: "Salary-backed loan for civil servants.",
    icon: Landmark,
    category: "employee",
  },
  {
    id: "Private Sector Employee",
    title: "Private Sector Employee",
    description: "Personal loan for employees in private companies.",
    icon: UserRound,
    category: "employee",
  },
  {
    id: "Small Business / SME",
    title: "Small Business / SME",
    description: "Funding for operating businesses.",
    icon: Building2,
    category: "business",
  },
  {
    id: "Purchase Order Finance",
    title: "Purchase Order Finance",
    description: "Funding to fulfil confirmed customer orders.",
    icon: PackageCheck,
    category: "business",
  },
  {
    id: "Invoice Finance",
    title: "Invoice Finance",
    description: "Funding while a business waits for invoice payment.",
    icon: ReceiptText,
    category: "business",
  },
] as const;

const customerSourceOptions = [
  "Website",
  "Walk-in",
  "WhatsApp",
  "Phone",
  "Referral",
];

const branchOptions = ["Maseru", "Leribe"];
const repaymentOptions = [
  "6 months",
  "12 months",
  "18 months",
  "24 months",
  "36 months",
];
const bankOptions = [
  "Standard Lesotho Bank",
  "Nedbank Lesotho",
  "FNB Lesotho",
  "Lesotho PostBank",
];

const employeeDocumentTemplates = [
  {
    id: "id-copy",
    name: "ID copy",
    description: "Valid national identification document.",
    required: true,
  },
  {
    id: "payslip",
    name: "Payslip",
    description: "Latest payslip for affordability review.",
    required: true,
  },
  {
    id: "bank-statement",
    name: "Bank statement",
    description: "Three-month bank statement for account behaviour.",
    required: true,
  },
  {
    id: "proof-of-residence",
    name: "Proof of residence",
    description: "Utility bill or official address confirmation.",
    required: true,
  },
  {
    id: "proof-of-employment",
    name: "Proof of employment",
    description: "Employer confirmation letter.",
    required: true,
  },
];

const businessDocumentTemplates = [
  {
    id: "business-registration",
    name: "Business registration",
    description: "Company or trader registration document.",
    required: true,
  },
  {
    id: "owner-id",
    name: "Owner ID",
    description: "Primary owner or signatory identification.",
    required: true,
  },
  {
    id: "business-bank-statement",
    name: "Business bank statement",
    description: "Six-month statement for operating account.",
    required: true,
  },
  {
    id: "purchase-order",
    name: "Purchase order",
    description: "Confirmed order supporting the facility request.",
    required: true,
  },
  {
    id: "invoice",
    name: "Invoice",
    description: "Invoice or debtor schedule relevant to funding.",
    required: true,
  },
  {
    id: "customer-contract",
    name: "Customer contract",
    description: "Underlying commercial agreement with end customer.",
    required: false,
  },
  {
    id: "business-profile",
    name: "Business profile",
    description: "Short company overview or capability statement.",
    required: false,
  },
];

type CustomerTypeId = (typeof customerTypeOptions)[number]["id"];

type FormState = {
  customerType: CustomerTypeId | "";
  applicantName: string;
  registrationNumber: string;
  phoneNumber: string;
  emailAddress: string;
  physicalAddress: string;
  employerOrSector: string;
  customerSource: string;
  loanProduct: string;
  amountRequested: string;
  repaymentPeriod: string;
  fundingPurpose: string;
  expectedPayoutDate: string;
  branch: string;
  monthlySalary: string;
  existingDeductions: string;
  employerName: string;
  employmentStatus: string;
  salaryPaymentDate: string;
  monthlyRevenue: string;
  mainCustomers: string;
  purchaseOrderValue: string;
  invoiceValue: string;
  expectedPaymentDate: string;
  operatingPeriod: string;
  customerBank: string;
  accountHolderName: string;
  accountNumber: string;
  accountType: string;
  bankVerificationStatus: string;
};

const defaultFormState: FormState = {
  customerType: "",
  applicantName: "",
  registrationNumber: "",
  phoneNumber: "",
  emailAddress: "",
  physicalAddress: "",
  employerOrSector: "",
  customerSource: "Website",
  loanProduct: "",
  amountRequested: "",
  repaymentPeriod: "12 months",
  fundingPurpose: "",
  expectedPayoutDate: "",
  branch: "Maseru",
  monthlySalary: "",
  existingDeductions: "",
  employerName: "",
  employmentStatus: "",
  salaryPaymentDate: "",
  monthlyRevenue: "",
  mainCustomers: "",
  purchaseOrderValue: "",
  invoiceValue: "",
  expectedPaymentDate: "",
  operatingPeriod: "",
  customerBank: "Standard Lesotho Bank",
  accountHolderName: "",
  accountNumber: "",
  accountType: "Current Account",
  bankVerificationStatus: "Pending",
};

export default function NewApplicationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formState, setFormState] = useState<FormState>(defaultFormState);
  const [uploadedDocuments, setUploadedDocuments] = useState<
    Record<string, boolean>
  >({});
  const [inlineNotice, setInlineNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const customerTypeMeta = customerTypeOptions.find(
    (option) => option.id === formState.customerType,
  );
  const isBusinessCustomer = customerTypeMeta?.category === "business";

  const visibleLoanProducts = useMemo(() => {
    if (!formState.customerType) {
      return loanProducts;
    }

    if (formState.customerType === "Government Employee") {
      return loanProducts.filter((product) => product.name === "Civil Servant Loan");
    }

    if (formState.customerType === "Private Sector Employee") {
      return loanProducts.filter((product) => product.name === "Private Sector Loan");
    }

    if (formState.customerType === "Small Business / SME") {
      return loanProducts.filter((product) => product.name === "SME Business Loan");
    }

    return loanProducts.filter((product) => product.name === formState.customerType);
  }, [formState.customerType]);

  const documentChecklist = useMemo(
    () =>
      (isBusinessCustomer
        ? businessDocumentTemplates
        : employeeDocumentTemplates
      ).map((document) => ({
        ...document,
        uploaded: uploadedDocuments[document.id] ?? false,
      })),
    [isBusinessCustomer, uploadedDocuments],
  );

  const requiredFieldValues = useMemo(() => {
    const commonValues = [
      formState.customerType,
      formState.applicantName,
      formState.registrationNumber,
      formState.phoneNumber,
      formState.emailAddress,
      formState.physicalAddress,
      formState.employerOrSector,
      formState.customerSource,
      formState.loanProduct,
      formState.amountRequested,
      formState.repaymentPeriod,
      formState.fundingPurpose,
      formState.expectedPayoutDate,
      formState.branch,
      formState.customerBank,
      formState.accountHolderName,
      formState.accountNumber,
      formState.accountType,
    ];

    const scenarioValues = isBusinessCustomer
      ? [
          formState.monthlyRevenue,
          formState.mainCustomers,
          formState.purchaseOrderValue,
          formState.invoiceValue,
          formState.expectedPaymentDate,
          formState.operatingPeriod,
        ]
      : [
          formState.monthlySalary,
          formState.existingDeductions,
          formState.employerName,
          formState.employmentStatus,
          formState.salaryPaymentDate,
        ];

    return [...commonValues, ...scenarioValues];
  }, [formState, isBusinessCustomer]);

  const completedRequiredFields = requiredFieldValues.filter(Boolean).length;
  const requiredDocuments = documentChecklist.filter((document) => document.required);
  const uploadedRequiredDocuments = requiredDocuments.filter(
    (document) => document.uploaded,
  ).length;
  const completeness = Math.round(
    ((completedRequiredFields + uploadedRequiredDocuments) /
      (requiredFieldValues.length + requiredDocuments.length)) *
      100,
  );

  const missingDocuments = requiredDocuments.filter((document) => !document.uploaded);
  const requestedAmount = Number(formState.amountRequested || 0);
  const repaymentMonths = Number.parseInt(formState.repaymentPeriod, 10) || 12;
  const estimatedMonthlyRepayment =
    requestedAmount > 0 ? (requestedAmount * 1.14) / repaymentMonths : 0;
  const eligibilityStatus =
    completeness >= 85
      ? "Ready for Initial Review"
      : completeness >= 60
        ? "Pre-Screening"
        : "Pending Data";

  const nextRecommendedAction = submitted
    ? "Hand over to AI Loan Review queue."
    : currentStep < formSteps.length - 1
      ? `Complete ${formSteps[currentStep + 1].toLowerCase()}`
      : missingDocuments.length
        ? "Upload remaining required documents"
        : "Submit for eligibility check";

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setInlineNotice("");
    setSubmitted(false);

    setFormState((currentState) => {
      const nextState = { ...currentState, [field]: value };

      if (field === "customerType") {
        nextState.loanProduct = "";
      }

      return nextState;
    });
  };

  const handleNextStep = () => {
    const validationMessage = getStepValidationMessage(
      currentStep,
      formState,
      isBusinessCustomer,
    );

    if (validationMessage) {
      setInlineNotice(validationMessage);
      return;
    }

    setInlineNotice("");
    setCurrentStep((step) => Math.min(step + 1, formSteps.length - 1));
  };

  const handleSaveDraft = () => {
    setSubmitted(false);
    setInlineNotice("Application draft saved for demo.");
  };

  const handleSubmit = () => {
    if (missingDocuments.length) {
      setSubmitted(false);
      setInlineNotice("Upload all required documents before submitting the file.");
      return;
    }

    setInlineNotice("Application submitted to AI Loan Review queue.");
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="New Loan Application"
        description="Guided origination flow for semi-functional loan intake and eligibility preparation."
        action={
          <div className="flex items-center gap-3">
            <Badge variant="warning">Demo Flow</Badge>
            <Badge variant="info">{formSteps[currentStep]}</Badge>
          </div>
        }
      />

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Step {currentStep + 1} of {formSteps.length}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {formSteps[currentStep]}
            </h2>
          </div>
          <div className="w-full max-w-md">
            <div className="flex items-center justify-between gap-3 text-sm text-[var(--color-muted)]">
              <span>Progress</span>
              <span>{Math.round(((currentStep + 1) / formSteps.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-slate-200">
              <div
                className="h-3 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
                style={{
                  width: `${((currentStep + 1) / formSteps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-6">
          {formSteps.map((step, index) => {
            const completed = index < currentStep;
            const active = index === currentStep;

            return (
              <div
                key={step}
                className={cn(
                  "rounded-[24px] border px-4 py-4",
                  active
                    ? "border-[var(--color-primary)] bg-slate-50"
                    : completed
                      ? "border-emerald-200 bg-emerald-50/80"
                      : "border-[var(--color-border)] bg-white",
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                      active
                        ? "bg-[var(--color-primary)] text-white"
                        : completed
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600",
                    )}
                  >
                    {completed ? <Check className="size-4" /> : index + 1}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                      Step {index + 1}
                    </p>
                    <p className="text-sm font-medium text-[var(--color-foreground)]">
                      {step}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_380px]">
        <div className="space-y-6">
          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            {currentStep === 0 ? (
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
                  Select customer type
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {customerTypeOptions.map((option) => {
                    const isSelected = formState.customerType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleFieldChange("customerType", option.id)}
                        className={cn(
                          "rounded-[28px] border p-5 text-left transition",
                          isSelected
                            ? "border-emerald-300 bg-emerald-50 shadow-[0_18px_35px_rgba(5,150,105,0.10)]"
                            : "border-[var(--color-border)] bg-white hover:border-slate-300 hover:bg-slate-50",
                        )}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                            <option.icon className="size-5" />
                          </div>
                          {isSelected ? (
                            <Badge variant="success">Selected</Badge>
                          ) : null}
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-[var(--color-foreground)]">
                          {option.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {currentStep === 1 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="Full name or business name"
                  value={formState.applicantName}
                  onChange={(value) => handleFieldChange("applicantName", value)}
                  placeholder="Enter applicant or business name"
                />
                <FormField
                  label="ID number or business registration number"
                  value={formState.registrationNumber}
                  onChange={(value) =>
                    handleFieldChange("registrationNumber", value)
                  }
                  placeholder="Enter registration reference"
                />
                <FormField
                  label="Phone number"
                  value={formState.phoneNumber}
                  onChange={(value) => handleFieldChange("phoneNumber", value)}
                  placeholder="+266 5..."
                />
                <FormField
                  label="Email address"
                  type="email"
                  value={formState.emailAddress}
                  onChange={(value) => handleFieldChange("emailAddress", value)}
                  placeholder="name@primecapitalfs.com"
                />
                <FormField
                  label="Physical address"
                  value={formState.physicalAddress}
                  onChange={(value) => handleFieldChange("physicalAddress", value)}
                  placeholder="Enter physical address"
                  className="md:col-span-2"
                />
                <FormField
                  label="Employer or business sector"
                  value={formState.employerOrSector}
                  onChange={(value) => handleFieldChange("employerOrSector", value)}
                  placeholder="Employer name or sector"
                />
                <SelectField
                  label="Customer source"
                  value={formState.customerSource}
                  options={customerSourceOptions}
                  onChange={(value) => handleFieldChange("customerSource", value)}
                />
              </div>
            ) : null}

            {currentStep === 2 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <SelectField
                  label="Loan product"
                  value={formState.loanProduct}
                  options={visibleLoanProducts.map((product) => product.name)}
                  onChange={(value) => handleFieldChange("loanProduct", value)}
                  placeholder="Select loan product"
                />
                <FormField
                  label="Amount requested"
                  value={formState.amountRequested}
                  onChange={(value) => handleFieldChange("amountRequested", value)}
                  placeholder="35000"
                />
                <SelectField
                  label="Preferred repayment period"
                  value={formState.repaymentPeriod}
                  options={repaymentOptions}
                  onChange={(value) => handleFieldChange("repaymentPeriod", value)}
                />
                <FormField
                  label="Expected payout date"
                  type="date"
                  value={formState.expectedPayoutDate}
                  onChange={(value) => handleFieldChange("expectedPayoutDate", value)}
                />
                <FormField
                  label="Purpose of funding"
                  value={formState.fundingPurpose}
                  onChange={(value) => handleFieldChange("fundingPurpose", value)}
                  placeholder="Describe the funding purpose"
                  className="md:col-span-2"
                />
                <SelectField
                  label="Branch"
                  value={formState.branch}
                  options={branchOptions}
                  onChange={(value) => handleFieldChange("branch", value)}
                />

                <div className="rounded-[28px] border border-[var(--color-border)] bg-slate-50/80 p-5 md:col-span-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                    Loan request snapshot
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <SummaryMini
                      label="Requested amount"
                      value={requestedAmount ? formatCurrency(requestedAmount) : "M0"}
                    />
                    <SummaryMini
                      label="Repayment period"
                      value={formState.repaymentPeriod}
                    />
                    <SummaryMini
                      label="Estimated monthly repayment"
                      value={
                        estimatedMonthlyRepayment
                          ? formatCurrency(estimatedMonthlyRepayment)
                          : "Pending"
                      }
                    />
                    <SummaryMini
                      label="Initial eligibility status"
                      value="Pending Data"
                    />
                  </div>
                  <p className="mt-4 text-sm text-[var(--color-muted)]">
                    Subject to final review and approval.
                  </p>
                </div>
              </div>
            ) : null}

            {currentStep === 3 ? (
              <div className="grid gap-5 md:grid-cols-2">
                {isBusinessCustomer ? (
                  <>
                    <FormField
                      label="Monthly revenue"
                      value={formState.monthlyRevenue}
                      onChange={(value) => handleFieldChange("monthlyRevenue", value)}
                      placeholder="Enter monthly revenue"
                    />
                    <FormField
                      label="Main customers"
                      value={formState.mainCustomers}
                      onChange={(value) => handleFieldChange("mainCustomers", value)}
                      placeholder="List main customers"
                    />
                    <FormField
                      label="Purchase order value"
                      value={formState.purchaseOrderValue}
                      onChange={(value) =>
                        handleFieldChange("purchaseOrderValue", value)
                      }
                      placeholder="Enter PO value"
                    />
                    <FormField
                      label="Invoice value"
                      value={formState.invoiceValue}
                      onChange={(value) => handleFieldChange("invoiceValue", value)}
                      placeholder="Enter invoice value"
                    />
                    <FormField
                      label="Expected payment date"
                      type="date"
                      value={formState.expectedPaymentDate}
                      onChange={(value) =>
                        handleFieldChange("expectedPaymentDate", value)
                      }
                    />
                    <FormField
                      label="Business operating period"
                      value={formState.operatingPeriod}
                      onChange={(value) => handleFieldChange("operatingPeriod", value)}
                      placeholder="e.g. 4 years"
                    />
                  </>
                ) : (
                  <>
                    <FormField
                      label="Monthly salary"
                      value={formState.monthlySalary}
                      onChange={(value) => handleFieldChange("monthlySalary", value)}
                      placeholder="Enter monthly salary"
                    />
                    <FormField
                      label="Existing monthly deductions"
                      value={formState.existingDeductions}
                      onChange={(value) =>
                        handleFieldChange("existingDeductions", value)
                      }
                      placeholder="Enter total deductions"
                    />
                    <FormField
                      label="Employer name"
                      value={formState.employerName}
                      onChange={(value) => handleFieldChange("employerName", value)}
                      placeholder="Enter employer name"
                    />
                    <FormField
                      label="Employment status"
                      value={formState.employmentStatus}
                      onChange={(value) =>
                        handleFieldChange("employmentStatus", value)
                      }
                      placeholder="Permanent, contract, probation..."
                    />
                    <FormField
                      label="Salary payment date"
                      type="date"
                      value={formState.salaryPaymentDate}
                      onChange={(value) =>
                        handleFieldChange("salaryPaymentDate", value)
                      }
                    />
                  </>
                )}
              </div>
            ) : null}

            {currentStep === 4 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <SelectField
                  label="Customer bank"
                  value={formState.customerBank}
                  options={bankOptions}
                  onChange={(value) => handleFieldChange("customerBank", value)}
                />
                <FormField
                  label="Account holder name"
                  value={formState.accountHolderName}
                  onChange={(value) =>
                    handleFieldChange("accountHolderName", value)
                  }
                  placeholder="Enter account holder name"
                />
                <FormField
                  label="Account number"
                  value={formState.accountNumber}
                  onChange={(value) => handleFieldChange("accountNumber", value)}
                  placeholder="Enter account number"
                />
                <SelectField
                  label="Account type"
                  value={formState.accountType}
                  options={["Current Account", "Savings Account", "Business Account"]}
                  onChange={(value) => handleFieldChange("accountType", value)}
                />
                <SelectField
                  label="Bank verification status"
                  value={formState.bankVerificationStatus}
                  options={["Pending", "In Review", "Verified"]}
                  onChange={(value) =>
                    handleFieldChange("bankVerificationStatus", value)
                  }
                />

                <div className="rounded-[28px] border border-amber-200 bg-amber-50 p-5 md:col-span-2">
                  <div className="flex items-start gap-3">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-white text-amber-700">
                      <WalletCards className="size-5" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-amber-900">
                        Bank verification pending
                      </p>
                      <p className="mt-2 text-sm leading-7 text-amber-800">
                        Customer account ownership will be confirmed before payout.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {currentStep === 5 ? (
              <div className="space-y-4">
                {documentChecklist.map((document) => (
                  <div
                    key={document.id}
                    className="flex flex-col gap-4 rounded-[28px] border border-[var(--color-border)] bg-white p-5 md:flex-row md:items-center md:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-semibold text-[var(--color-foreground)]">
                          {document.name}
                        </p>
                        <Badge variant={document.uploaded ? "success" : document.required ? "warning" : "default"}>
                          {document.uploaded
                            ? "Uploaded"
                            : document.required
                              ? "Required"
                              : "Optional"}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                        {document.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setUploadedDocuments((currentDocuments) => ({
                          ...currentDocuments,
                          [document.id]: !currentDocuments[document.id],
                        }))
                      }
                      className={cn(
                        buttonVariants({
                          variant: document.uploaded ? "secondary" : "outline",
                        }),
                        "rounded-2xl px-4",
                      )}
                    >
                      <Upload className="size-4" />
                      {document.uploaded ? "Uploaded" : "Upload"}
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {(inlineNotice || submitted) && (
            <div
              className={cn(
                "rounded-[28px] border px-5 py-4 text-sm",
                submitted
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : inlineNotice.includes("saved")
                    ? "border-blue-200 bg-blue-50 text-blue-800"
                    : "border-amber-200 bg-amber-50 text-amber-900",
              )}
            >
              <div className="flex items-start gap-3">
                {submitted ? (
                  <BadgeCheck className="mt-0.5 size-4 text-emerald-600" />
                ) : inlineNotice.includes("saved") ? (
                  <Save className="mt-0.5 size-4 text-blue-600" />
                ) : (
                  <TriangleAlert className="mt-0.5 size-4 text-amber-600" />
                )}
                <div className="space-y-3">
                  <p>{inlineNotice}</p>
                  {submitted ? (
                    <Link
                      href="/loan-review"
                      className={cn(
                        buttonVariants(),
                        "h-10 rounded-2xl bg-[var(--color-success)] px-4 text-sm hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]",
                      )}
                    >
                      Go to Loan Review
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                  <PhoneCall className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-foreground)]">
                    Origination controls
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    Save progress, move steps, or submit to the review queue.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-2xl"
                  onClick={() => setCurrentStep((step) => Math.max(0, step - 1))}
                  disabled={currentStep === 0}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-2xl"
                  onClick={handleSaveDraft}
                >
                  Save Draft
                </Button>
                {currentStep < formSteps.length - 1 ? (
                  <Button type="button" className="rounded-2xl" onClick={handleNextStep}>
                    Next Step
                    <ChevronRight className="size-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="rounded-2xl bg-[var(--color-success)] hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]"
                    onClick={handleSubmit}
                  >
                    Submit for Eligibility Check
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card-surface sticky top-24 rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Application Summary
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  {formState.applicantName || "Prospective borrower"}
                </h3>
              </div>
              <div className="flex size-11 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white">
                {getInitials(formState.applicantName || "PC")}
              </div>
            </div>

            <div className="mt-6 rounded-[26px] border border-[var(--color-border)] bg-slate-50/80 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[var(--color-muted)]">
                  Application completeness
                </span>
                <span className="text-sm font-semibold text-[var(--color-foreground)]">
                  {completeness}%
                </span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-slate-200">
                <div
                  className="h-3 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
                  style={{ width: `${completeness}%` }}
                />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <SummaryPanelItem
                label="Missing documents"
                value={missingDocuments.length.toString()}
                icon={FileCheck2}
              />
              <SummaryPanelItem
                label="Estimated monthly repayment"
                value={
                  estimatedMonthlyRepayment
                    ? formatCurrency(estimatedMonthlyRepayment)
                    : "Pending"
                }
                icon={Banknote}
              />
              <SummaryPanelItem
                label="Initial eligibility status"
                value={eligibilityStatus}
                icon={ShieldCheck}
              />
              <SummaryPanelItem
                label="Next recommended action"
                value={nextRecommendedAction}
                icon={ClipboardList}
              />
            </div>

            <div className="mt-6 rounded-[26px] border border-amber-200 bg-amber-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Missing documents
              </p>
              <div className="mt-3 space-y-2">
                {missingDocuments.length ? (
                  missingDocuments.map((document) => (
                    <div
                      key={document.id}
                      className="rounded-2xl bg-white/80 px-3 py-2 text-sm text-amber-900"
                    >
                      {document.name}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-emerald-700">
                    All required documents uploaded.
                  </p>
                )}
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </label>
      <Input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 h-12 rounded-2xl border-slate-200 bg-white shadow-none focus-visible:border-emerald-500 focus-visible:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 flex h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-[var(--color-foreground)] shadow-none outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]"
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function SummaryMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-[var(--color-border)] bg-white px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-base font-semibold text-[var(--color-foreground)]">
        {value}
      </p>
    </div>
  );
}

function SummaryPanelItem({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof FileCheck2;
}) {
  return (
    <div className="flex items-start gap-3 rounded-[24px] border border-[var(--color-border)] bg-white p-4">
      <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
        <Icon className="size-[18px]" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
          {label}
        </p>
        <p className="mt-2 text-sm font-semibold leading-6 text-[var(--color-foreground)]">
          {value}
        </p>
      </div>
    </div>
  );
}

function getStepValidationMessage(
  currentStep: number,
  formState: FormState,
  isBusinessCustomer: boolean,
) {
  if (currentStep === 0 && !formState.customerType) {
    return "Select a customer type before moving to the next step.";
  }

  if (currentStep === 1 && (!formState.applicantName || !formState.phoneNumber)) {
    return "Add the applicant name and phone number before continuing.";
  }

  if (
    currentStep === 2 &&
    (!formState.loanProduct || !formState.amountRequested || !formState.fundingPurpose)
  ) {
    return "Complete the key loan request fields before continuing.";
  }

  if (
    currentStep === 3 &&
    (isBusinessCustomer
      ? !formState.monthlyRevenue || !formState.mainCustomers
      : !formState.monthlySalary || !formState.employerName)
  ) {
    return "Add the primary income or business information before continuing.";
  }

  if (currentStep === 4 && (!formState.accountHolderName || !formState.accountNumber)) {
    return "Complete the customer bank details before continuing.";
  }

  return "";
}
