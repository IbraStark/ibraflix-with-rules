#!/bin/bash

# Initialize Context Script
# This script maps the project hierarchy and displays architecture overview
# Run this before starting development to provide context to AI assistants

echo "=========================================="
echo "Fortech Angular Project - Context Mapping"
echo "=========================================="
echo ""

# Project root
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$PROJECT_ROOT"

echo "📁 Project Root: $PROJECT_ROOT"
echo ""

# Display feature structure
echo "🏗️  Feature Structure:"
echo "----------------------"
if [ -d "src/app/features" ]; then
  echo "Features found:"
  ls -1 src/app/features/ | while read feature; do
    echo "  📦 $feature"
    if [ -d "src/app/features/$feature/core" ]; then
      echo "    ├── core/"
      [ -d "src/app/features/$feature/core/entities" ] && echo "    │   ├── entities/ ($(ls -1 src/app/features/$feature/core/entities/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/core/repositories" ] && echo "    │   ├── repositories/ ($(ls -1 src/app/features/$feature/core/repositories/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/core/use-cases" ] && echo "    │   └── use-cases/ ($(ls -1 src/app/features/$feature/core/use-cases/*.ts 2>/dev/null | wc -l) files)"
    fi
    if [ -d "src/app/features/$feature/data" ]; then
      echo "    ├── data/"
      [ -d "src/app/features/$feature/data/repositories" ] && echo "    │   ├── repositories/ ($(ls -1 src/app/features/$feature/data/repositories/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/data/data-sources" ] && echo "    │   ├── data-sources/ ($(ls -1 src/app/features/$feature/data/data-sources/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/data/models" ] && echo "    │   ├── models/ ($(ls -1 src/app/features/$feature/data/models/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/data/mappers" ] && echo "    │   ├── mappers/ ($(ls -1 src/app/features/$feature/data/mappers/*.ts 2>/dev/null | wc -l) files)"
      [ -d "src/app/features/$feature/data/enums" ] && echo "    │   └── enums/ ($(ls -1 src/app/features/$feature/data/enums/*.ts 2>/dev/null | wc -l) files)"
    fi
    if [ -d "src/app/features/$feature/presentation" ]; then
      echo "    └── presentation/"
      [ -d "src/app/features/$feature/presentation/pages" ] && echo "        ├── pages/ ($(find src/app/features/$feature/presentation/pages -type d -mindepth 1 2>/dev/null | wc -l) pages)"
      [ -d "src/app/features/$feature/presentation/components" ] && echo "        └── components/ ($(find src/app/features/$feature/presentation/components -type d -mindepth 1 2>/dev/null | wc -l) components)"
    fi
    echo ""
  done
else
  echo "  No features directory found"
fi

echo ""

# Display shared structure
echo "🔧 Shared Components & Services:"
echo "--------------------------------"
if [ -d "src/app/shared" ]; then
  [ -d "src/app/shared/components" ] && echo "  📦 components/ ($(find src/app/shared/components -type d -mindepth 1 2>/dev/null | wc -l) components)"
  [ -d "src/app/shared/services" ] && echo "  🔌 services/ ($(ls -1 src/app/shared/services/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/guards" ] && echo "  🛡️  guards/ ($(ls -1 src/app/shared/guards/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/interceptors" ] && echo "  🔄 interceptors/ ($(ls -1 src/app/shared/interceptors/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/directive" ] && echo "  📝 directive/ ($(ls -1 src/app/shared/directive/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/pipes" ] && echo "  🔀 pipes/ ($(ls -1 src/app/shared/pipes/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/utils" ] && echo "  🛠️  utils/ ($(ls -1 src/app/shared/utils/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/constants" ] && echo "  📋 constants/ ($(ls -1 src/app/shared/constants/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/types" ] && echo "  📝 types/ ($(ls -1 src/app/shared/types/*.ts 2>/dev/null | wc -l) files)"
  [ -d "src/app/shared/layout" ] && echo "  🏛️  layout/ ($(find src/app/shared/layout -type d -mindepth 1 2>/dev/null | wc -l) layouts)"
else
  echo "  No shared directory found"
fi

echo ""

# Display environments
echo "🌍 Environment Configurations:"
echo "------------------------------"
if [ -d "src/environments" ]; then
  ls -1 src/environments/*.ts 2>/dev/null | while read env; do
    echo "  📄 $(basename $env)"
  done
else
  echo "  No environments directory found"
fi

echo ""

# Display key configuration files
echo "⚙️  Configuration Files:"
echo "-------------------------"
[ -f "package.json" ] && echo "  ✅ package.json"
[ -f "angular.json" ] && echo "  ✅ angular.json"
[ -f "tsconfig.json" ] && echo "  ✅ tsconfig.json"
[ -f "eslint.config.js" ] && echo "  ✅ eslint.config.js"
[ -f "tailwind.config.js" ] && echo "  ✅ tailwind.config.js"

echo ""

# Display path aliases from tsconfig
echo "🔗 TypeScript Path Aliases:"
echo "----------------------------"
if [ -f "tsconfig.json" ]; then
  grep -A 10 '"paths"' tsconfig.json | grep -E '^\s+"@' | sed 's/.*"\(@[^"]*\)".*/  \1/' || echo "  (Could not parse path aliases)"
fi

echo ""

# Display architecture summary
echo "📊 Architecture Summary:"
echo "-----------------------"
echo "  Architecture: Clean Architecture (Core → Data → Presentation)"
echo "  Framework: Angular 20 (Standalone Components)"
echo "  Language: TypeScript (Strict Mode)"
echo "  Styling: SCSS + Tailwind CSS"
echo "  State: RxJS + Angular Signals"

echo ""

# Display reference features
echo "📚 Reference Features (for pattern examples):"
echo "----------------------------------------------"
if [ -d "src/app/features/documents" ]; then
  echo "  📖 documents/ - Complete feature example"
fi
if [ -d "src/app/features/dashboard" ]; then
  echo "  📊 dashboard/ - Dashboard feature example"
fi
if [ -d "src/app/features/roles" ]; then
  echo "  👥 roles/ - CRUD feature example"
fi

echo ""
echo "=========================================="
echo "Context mapping complete!"
echo "=========================================="
echo ""
echo "💡 Tips:"
echo "  - Always use path aliases (@features/*, @shared/*)"
echo "  - Follow Clean Architecture layers (Core → Data → Presentation)"
echo "  - Use inject() for dependency injection"
echo "  - Use signals for reactive state"
echo "  - Use takeUntilDestroyed() for subscriptions"
echo ""
