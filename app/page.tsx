"use client";

import { useState } from 'react';
import {
  Tag,
  Zap,
  Brain,
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Play,
  Shield,
  BarChart3,
  Target,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function KlusterLabelLanding() {
  const [tickets, setTickets] = useState(1000);
  const [teamSize, setTeamSize] = useState(5);
  const [labelTime, setLabelTime] = useState(90);

  const hoursPerMonth = (tickets * labelTime) / 3600;
  const costPerMonth = Math.round(hoursPerMonth * 35);
  const annualSavings = costPerMonth * 12;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Tag className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">KlusterLabel</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#pricing" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">Pricing</a>
            <a href="#roi" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">ROI Calculator</a>
            <a
              href="#trial"
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              95%+ Accuracy Guaranteed
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6 text-balance">
              Stop Wasting 20 Hours/Week Labeling Support Tickets
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              KlusterLabel auto-classifies your Zendesk, Intercom, and Salesforce tickets with 95%+ accuracy using AI. Set up in 5 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#trial"
                className="inline-flex items-center justify-center bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-colors text-lg font-semibold shadow-lg shadow-emerald-600/30"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <button className="inline-flex items-center justify-center border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white px-8 py-4 rounded-lg hover:border-emerald-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-lg font-semibold">
                <Play className="mr-2 h-5 w-5" />
                Watch 2-Min Demo
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </div>

          {/* Before/After Visual */}
          <div className="relative">
            <div className="grid grid-cols-1 gap-4">
              {/* BEFORE */}
              <div className="bg-red-50 dark:bg-red-900/10 border-2 border-red-200 dark:border-red-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-red-800 dark:text-red-200">BEFORE (Manual)</span>
                  <Clock className="h-5 w-5 text-red-600" />
                </div>
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <p className="font-mono text-xs bg-white dark:bg-slate-800 p-2 rounded">
                    "Can't login after password reset"
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 animate-pulse"></div>
                    <span>Agent reads ticket...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 animate-pulse"></div>
                    <span>Manually selects category, priority...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 animate-pulse"></div>
                    <span>Routes to team...</span>
                  </div>
                  <div className="pt-2 border-t border-red-200 dark:border-red-800 flex items-center justify-between">
                    <span className="font-semibold text-red-800 dark:text-red-200">Time:</span>
                    <span className="text-2xl font-bold text-red-600">2-3 min</span>
                  </div>
                </div>
              </div>

              {/* AFTER */}
              <div className="bg-emerald-50 dark:bg-emerald-900/10 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-emerald-800 dark:text-emerald-200">AFTER (KlusterLabel)</span>
                  <Zap className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <p className="font-mono text-xs bg-white dark:bg-slate-800 p-2 rounded">
                    "Can't login after password reset"
                  </p>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Category: <strong>Authentication</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Priority: <strong>High</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Route to: <strong>Platform Team</strong></span>
                  </div>
                  <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-200">Time:</span>
                    <span className="text-2xl font-bold text-emerald-600">0.3 sec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Stats */}
      <section className="bg-slate-100 dark:bg-slate-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Your Support Team Shouldn't Be Data Entry Clerks
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            Manual ticket labeling is expensive, boring, and wastes your team's talent
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-slate-200 dark:border-slate-700">
              <div className="text-5xl font-bold text-emerald-600 mb-2">23%</div>
              <p className="text-slate-600 dark:text-slate-300 mb-2">
                Average time support teams spend on manual categorization
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Source: Zendesk Benchmark Report 2024
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-slate-200 dark:border-slate-700">
              <div className="text-5xl font-bold text-emerald-600 mb-2">18 hrs</div>
              <p className="text-slate-600 dark:text-slate-300 mb-2">
                Wasted per week per 5-person support team on ticket labeling
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Based on 1000 tickets/month
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-slate-200 dark:border-slate-700">
              <div className="text-5xl font-bold text-emerald-600 mb-2">$42K</div>
              <p className="text-slate-600 dark:text-slate-300 mb-2">
                Annual cost of manual labeling for mid-sized support team
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                At $35/hour loaded cost
              </p>
            </div>
          </div>

          <div className="mt-12 max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
            <p className="text-xl italic text-slate-900 dark:text-white mb-4">
              "We were spending 4 hours/day just tagging tickets. KlusterLabel cut that to zero. Our team now focuses on actually helping customers."
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              — Sarah Chen, Support Lead @ Acme SaaS
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Everything You Need to Eliminate Manual Labeling
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            Set up in 5 minutes. No code required.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Tag className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Multi-Label Classification
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Assign multiple tags simultaneously: category, priority, product area, and custom fields. All in one pass.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Category + Priority + Routing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Sentiment analysis included</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Active Learning
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Gets smarter over time. Learns from corrections and adapts to new patterns automatically.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Self-optimizing AI</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Improves accuracy weekly</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Confidence Scores
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Know when to review. Configure thresholds for auto-labeling vs human review.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>95%+ confidence → Auto-label</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Lower scores flagged for review</span>
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Bulk Operations
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Label 10,000 tickets in minutes. Perfect for enriching historical data or backlog cleanup.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Process years of tickets</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Re-classify after changes</span>
                </li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Custom Taxonomy
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Use your existing labels or create new categories. Supports hierarchical structures.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Import current tags</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Team-specific rules</span>
                </li>
              </ul>
            </div>

            {/* Feature 6 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Smart Routing
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Auto-assign tickets to the right team based on category, priority, and availability.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>Route by product area</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 mt-0.5" />
                  <span>SLA-based assignment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi" className="bg-emerald-50 dark:bg-emerald-900/10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Calculate Your Savings
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-12">
            See how much time and money KlusterLabel will save your team
          </p>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  How many support tickets per month?
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={tickets}
                  onChange={(e) => setTickets(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-right text-2xl font-bold text-emerald-600 mt-2">
                  {tickets.toLocaleString()}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Average time to manually label (seconds)?
                </label>
                <input
                  type="range"
                  min="30"
                  max="180"
                  step="10"
                  value={labelTime}
                  onChange={(e) => setLabelTime(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-right text-2xl font-bold text-emerald-600 mt-2">
                  {labelTime} seconds
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                💰 Your Savings with KlusterLabel
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Hours saved per month</div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {hoursPerMonth.toFixed(0)} hours
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Cost savings per month</div>
                  <div className="text-3xl font-bold text-emerald-600">
                    ${costPerMonth.toLocaleString()}
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Annual savings</div>
                  <div className="text-3xl font-bold text-emerald-600">
                    ${annualSavings.toLocaleString()}
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">ROI</div>
                  <div className="text-3xl font-bold text-emerald-600">
                    {((annualSavings / 5988) * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-12">
            Start with 14-day free trial. No credit card required.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Starter</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900 dark:text-white">$199</span>
                <span className="text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Up to 1,000 tickets/month</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">All core features</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Email support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">14-day free trial</span>
                </li>
              </ul>
              <a
                href="#trial"
                className="block text-center bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white px-6 py-3 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-semibold"
              >
                Start Free Trial
              </a>
            </div>

            {/* Professional */}
            <div className="bg-emerald-600 rounded-xl p-8 border-2 border-emerald-500 relative transform scale-105">
              <div className="absolute -top-4 left-0 right-0 flex justify-center">
                <span className="bg-yellow-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">$499</span>
                <span className="text-emerald-100">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Up to 5,000 tickets/month</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Custom taxonomies</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Priority support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Active learning</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-white mr-2 mt-0.5" />
                  <span className="text-white">Advanced analytics</span>
                </li>
              </ul>
              <a
                href="#trial"
                className="block text-center bg-white text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold"
              >
                Start Free Trial
              </a>
            </div>

            {/* Enterprise */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Enterprise</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900 dark:text-white">Custom</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Unlimited tickets</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Custom models</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Dedicated support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">SLA guarantees</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mr-2 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">Self-hosted option</span>
                </li>
              </ul>
              <a
                href="#trial"
                className="block text-center bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white px-6 py-3 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-semibold"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="trial" className="bg-emerald-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Start Saving 20 Hours/Week Today
          </h2>
          <p className="text-emerald-100 text-xl mb-8">
            Join 200+ support teams who eliminated manual ticket labeling.
          </p>
          <form
            action="https://formspree.io/f/YOUR_FORM_ID"
            method="POST"
            className="max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="flex-1 px-6 py-4 rounded-lg text-slate-900 text-lg"
              />
              <button
                type="submit"
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-emerald-50 transition-colors font-semibold text-lg whitespace-nowrap"
              >
                Start Free Trial
              </button>
            </div>
            <p className="text-emerald-100 text-sm mt-4">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Tag className="h-6 w-6 text-emerald-600" />
                <span className="text-lg font-bold text-slate-900 dark:text-white">KlusterLabel</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Auto-classify support tickets with AI. Save 20 hours/week.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#roi">ROI Calculator</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="/docs">Documentation</a></li>
                <li><a href="/security">Security</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-600 dark:text-slate-400 mt-8">
            © 2025 KlusterLabel. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
