<template>
  <section class="join">
    <header class="head">
      <h1>{{ $t("application_form.header.title") }} {{ $t("application_form.header.title_highlight") }}</h1>
      <span v-if="invitePending" class="skeleton invite-loading"></span>
      <p v-else-if="inviteToken" class="invite">
        {{
          inviteNote
            ? $t("application_form.header.invited_badge_for", { name: inviteNote })
            : $t("application_form.header.invited_badge")
        }}
      </p>
    </header>

    <ClientOnly>
      <Transition name="swap" mode="out-in" @enter="focusHeading">
        <div v-if="isSubmitted" key="done" class="body done" role="status">
          <svg class="seal" viewBox="0 0 84 84" aria-hidden="true">
            <circle v-for="n in 3" :key="n" cx="42" cy="42" r="38" pathLength="100" />
            <path d="M27 43l10 10 20-21" pathLength="100" />
          </svg>
          <h2 tabindex="-1">{{ $t("application_form.success.title") }} {{ $t("application_form.success.title_highlight") }}</h2>
          <p>{{ $t("application_form.success.message") }}</p>
          <button type="button" class="primary" @click="router.push('/')">
            {{ $t("application_form.nav.back_to_home") }}
          </button>
        </div>

        <form v-else key="form" ref="formEl" class="body form" :class="`step-${currentStep}`" @submit.prevent="handleNextStep">
          <ol class="steps">
            <li
              v-for="(key, i) in stepKeys"
              :key="key"
              :class="{ reached: currentStep > i }"
              :aria-current="currentStep === i + 1 ? 'step' : undefined"
            >
              {{ $t(`application_form.steps.${key}.section_title`) }}
            </li>
          </ol>

          <Transition
            :name="direction"
            mode="out-in"
            @enter="focusHeading"
            @after-enter="isMoving = false"
          >
            <div :key="currentStep">
              <h2 tabindex="-1">
                {{ $t(`application_form.steps.${stepKeys[currentStep - 1]}.section_title`) }}
              </h2>
              <p class="note">{{ $t("application_form.required_note") }}</p>

              <div v-if="currentStep === 1" class="fields">
                <div class="field">
                  <label for="fullname">{{ $t("application_form.steps.personal_info.fullname.label") }}</label>
                  <input
                    id="fullname"
                    v-model="form.fullname"
                    type="text"
                    autocomplete="name"
                    :placeholder="$t('application_form.steps.personal_info.fullname.placeholder')"
                    required
                  />
                </div>

                <div class="field">
                  <label for="email">{{ $t("application_form.steps.personal_info.email.label") }}</label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    autocomplete="email"
                    :placeholder="$t('application_form.steps.personal_info.email.placeholder')"
                    required
                  />
                </div>

                <div class="field">
                  <label for="contact">{{ $t("application_form.steps.personal_info.contact.label") }}</label>
                  <div class="contact">
                    <select
                      v-model="form.contact_type"
                      :aria-label="$t('application_form.steps.personal_info.contact.platform_placeholder')"
                      required
                    >
                      <option value="" disabled>
                        {{ $t("application_form.steps.personal_info.contact.platform_placeholder") }}
                      </option>
                      <option v-for="(_, key) in contactTypes" :key="key" :value="key">
                        {{ $t(`application_form.steps.personal_info.contact.types.${key}`) }}
                      </option>
                    </select>
                    <input
                      id="contact"
                      v-model="form.contact_value"
                      type="text"
                      :placeholder="$t('application_form.steps.personal_info.contact.placeholder')"
                      required
                    />
                  </div>
                </div>

                <div class="field">
                  <label for="birthdate">{{ $t("application_form.steps.personal_info.birthdate.label") }}</label>
                  <input
                    id="birthdate"
                    v-model="form.birthdate"
                    type="date"
                    autocomplete="bday"
                    :min="minBirthdate"
                    :max="maxBirthdate"
                    required
                  />
                </div>
              </div>

              <div v-if="currentStep === 2" class="fields">
                <fieldset class="field">
                  <legend>{{ $t("application_form.steps.profile.main_interest.label") }}</legend>
                  <div class="chips">
                    <label v-for="area in interestAreas" :key="area.id" class="chip">
                      <input v-model="form.main_interest" type="checkbox" :value="area.id" />
                      <span>{{ $t(`application_form.interest_areas.${area.id}.label`) }}</span>
                    </label>
                  </div>
                </fieldset>

                <Transition name="reveal">
                  <div v-if="form.main_interest.includes('other')" class="field">
                    <label for="other_interest">{{ $t("application_form.steps.profile.other_interest.label") }}</label>
                    <textarea
                      id="other_interest"
                      v-model="form.other_interest"
                      rows="4"
                      :placeholder="$t('application_form.steps.profile.other_interest.placeholder')"
                      required
                    ></textarea>
                  </div>
                </Transition>

                <Transition name="reveal">
                  <fieldset v-if="needsSubInterest" class="field">
                    <legend>{{ $t("application_form.steps.profile.sub_interest.label") }}</legend>
                    <div class="chips">
                      <template v-for="interest in selectedInterests" :key="interest.id">
                        <label v-for="(sub, i) in interest.sub" :key="sub.id" class="chip pop" :style="{ '--i': i }">
                          <input v-model="form.sub_interest" type="checkbox" :value="sub.id" />
                          <span>{{ $t(`application_form.interest_areas.${interest.id}.sub.${sub.id}`) }}</span>
                        </label>
                      </template>
                    </div>
                  </fieldset>
                </Transition>

                <div class="pair">
                  <div class="field">
                    <label for="english_level">{{ $t("application_form.steps.profile.english_level.label") }}</label>
                    <select id="english_level" v-model="form.english_level" required>
                      <option value="" disabled>
                        {{ $t("application_form.steps.profile.english_level.placeholder") }}
                      </option>
                      <option v-for="(level, key) in englishLevels" :key="key" :value="level.value">
                        {{ $t(`application_form.steps.profile.english_level.levels.${key}`) }}
                      </option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="experience_level">{{ $t("application_form.steps.profile.experience_level.label") }}</label>
                    <select id="experience_level" v-model="form.experience_level" required>
                      <option v-for="(_, key) in experienceLevels" :key="key" :value="key">
                        {{ $t(`application_form.steps.profile.experience_level.levels.${key}`) }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div v-if="currentStep === 3" class="fields">
                <div class="field">
                  <label for="reason">{{ $t("application_form.steps.final.reason.label") }}</label>
                  <textarea
                    id="reason"
                    v-model="form.reason"
                    rows="8"
                    :placeholder="$t('application_form.steps.final.reason.placeholder')"
                    required
                  ></textarea>
                </div>

                <template v-if="isMinor">
                  <div class="field">
                    <label for="parent_mail">{{ $t("application_form.steps.final.parental_consent.mail") }}</label>
                    <input
                      id="parent_mail"
                      v-model="form.parent_mail"
                      type="email"
                      placeholder="mail@gmail.com"
                      required
                    />
                  </div>
                  <label class="check">
                    <input v-model="form.parental_consent" type="checkbox" required />
                    <span>{{ $t("application_form.steps.final.parental_consent.text") }}</span>
                  </label>
                </template>

                <label class="check">
                  <input v-model="form.agreed_to_terms" type="checkbox" required />
                  <i18n-t keypath="application_form.steps.final.agreement.text" tag="span" scope="global">
                    <template #tos>
                      <NuxtLink to="/terms" target="_blank">{{ $t("application_form.steps.final.agreement.link_tos") }}</NuxtLink>
                    </template>
                    <template #coc>
                      <NuxtLink to="/conduct" target="_blank">{{ $t("application_form.steps.final.agreement.link_coc") }}</NuxtLink>
                    </template>
                    <template #prc>
                      <NuxtLink to="/privacy" target="_blank">{{ $t("application_form.steps.final.agreement.link_prc") }}</NuxtLink>
                    </template>
                  </i18n-t>
                </label>
              </div>

            </div>
          </Transition>

          <p v-if="stepError || submitError" :key="errorCount" class="error" role="alert">{{ stepError || submitError }}</p>

          <div class="actions">
            <button v-if="currentStep > 1" type="button" class="secondary" :disabled="isSubmitting" @click="goBack">
              {{ $t("application_form.buttons.back") }}
            </button>
            <button v-if="currentStep < 3" type="submit" class="primary">
              {{ $t("application_form.buttons.next") }}
            </button>
            <HoldButton
              v-else
              class="primary send"
              :disabled="isSubmitting"
              :can-start="isFormValid"
              aria-describedby="hold-hint"
              @confirm="submitForm"
            >
              <FontAwesomeIcon :icon="isSubmitting ? faSpinner : faCheck" :spin="isSubmitting" class="mark" />
              {{ $t(isSubmitting ? "application_form.buttons.submitting" : "application_form.buttons.submit") }}
            </HoldButton>
          </div>
          <p v-if="currentStep === 3" id="hold-hint" class="hint">{{ $t("application_form.buttons.hold_hint") }}</p>
        </form>
      </Transition>

      <template #fallback>
        <JoinSkeleton class="body" />
      </template>
    </ClientOnly>

    <aside class="info" :aria-label="$t('info_card.header.title')">
      <div v-for="key in infoKeys" :key="key">
        <h3>{{ $t(`info_card.items.${key}.title`) }}</h3>
        <p>{{ $t(`info_card.items.${key}.description`) }}</p>
      </div>
    </aside>

    <img class="banner skeleton" src="/banner-welcome.png" alt="Welcome To Our Team" width="1024" height="320" loading="lazy" />
  </section>
</template>

<style scoped>
/* Title and notes on the left, form on the right; stacked on small screens */
.join {
  /* Filled circle with the tick cut out; used as a mask so it takes any color */
  --check-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='2 2 16 16'%3E%3Cpath fill-rule='evenodd' d='M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z'/%3E%3C/svg%3E");

  display: grid;
  grid-template:
    "head form" auto
    "info form" 1fr
    "banner banner" auto / minmax(0, 340px) minmax(0, 600px);
  justify-content: center;
  gap: var(--space-5) var(--space-7);
  min-height: 100dvh;
  padding: var(--page-top) var(--page-x) var(--space-7);
  font-family: "Poppins", sans-serif;
}

.head { grid-area: head; }
.body { grid-area: form; }
.info { grid-area: info; }

.banner {
  grid-area: banner;
  width: 100%;
  margin-top: var(--space-5);
  border-radius: var(--panel-round);
}

h1,
h2,
h3,
p {
  margin: 0;
}

h1 {
  font-size: 2.5rem;
  font-weight: 600;
  text-wrap: balance;
}

.invite {
  margin-top: var(--space-3);
  color: var(--accent-color);
}

.info {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.info h3 {
  margin-bottom: var(--space-1);
  font-size: 1rem;
  font-weight: 500;
}

.info p,
.done p {
  color: var(--text-color2);
  font-size: 0.9375rem;
  line-height: 1.6;
}

/* One brand color per step; everything active in a step uses --step-color */
.step-1 { --step-color: var(--main1-color); }
.step-2 { --step-color: var(--main2-color); }
.step-3 { --step-color: var(--main3-color); }

/* Steps */
.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  margin: 0 0 var(--space-6);
  padding: 0;
  list-style: none;
}

.steps li {
  position: relative;
  padding-top: var(--space-2);
  border-top: 2px solid var(--border-color);
  transition: color 0.3s;
  color: var(--text-color3);
  font-size: 0.875rem;
}

.steps .reached { color: var(--text-color2); }

/* The line fills from the left when its step is reached */
.steps li::before {
  content: "";
  position: absolute;
  inset: -2px 0 auto;
  height: 2px;
  background: var(--main1-color);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s ease-out;
}
.steps li:nth-child(2)::before { background: var(--main2-color); }
.steps li:nth-child(3)::before { background: var(--main3-color); }
.steps .reached::before { transform: scaleX(1); }

.steps [aria-current] {
  color: var(--text-color);
  font-weight: 500;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
  scroll-margin-top: var(--page-top);
}

h2:focus { outline: none; }

.note {
  margin-top: var(--space-1);
  color: var(--text-color3);
  font-size: 0.875rem;
}

/* Fields: label to input 8, field to field 20, group to group 32 */
.fields {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.field > label,
legend {
  padding: 0;
  font-size: 0.9375rem;
  font-weight: 500;
}

/* A legend ignores the fieldset's gap */
legend { margin-bottom: var(--space-2); }

.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.contact {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: var(--space-2);
}

input:not([type="checkbox"]),
select,
textarea {
  width: 100%;
  min-height: 48px;
  padding: var(--control-y) var(--control-x);
  border: 1px solid var(--border-color);
  border-radius: var(--round-full);
  background-color: var(--sc-color);
  color: var(--text-color);
  font: inherit;
  transition: border-color 0.2s, background-color 0.2s;
}

textarea {
  border-radius: var(--field-round);
  resize: vertical;
}

::placeholder { color: var(--text-color3); }

:is(input:not([type="checkbox"]), select, textarea):focus {
  outline: none;
  border-color: var(--step-color);
  background-color: var(--trd-color);
}

/* Field feedback: label lights up on focus, a tick appears once the answer is valid */
.field > label,
legend {
  transition: color 0.2s;
}

.field:focus-within > :is(label, legend) { color: var(--step-color); }

.field > label::after,
legend::after {
  content: "";
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-left: var(--space-2);
  background: var(--step-color);
  mask: var(--check-icon) center / contain no-repeat;
  vertical-align: -0.15em;
  opacity: 0;
  transform: scale(0);
  transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.6, 1), opacity 0.15s;
}

.field:has(:user-valid):not(:has(:invalid)) > label::after,
.field:has(:checked) > legend::after {
  opacity: 1;
  transform: none;
}

:is(input:not([type="checkbox"]), select, textarea):user-invalid {
  border-color: var(--error-color);
  animation: shake 0.35s;
}

select {
  padding-right: var(--space-6);
  appearance: none;
  background-image:
    linear-gradient(45deg, transparent 50%, var(--text-color2) 50%),
    linear-gradient(-45deg, transparent 50%, var(--text-color2) 50%);
  background-position: right 25px center, right 20px center;
  background-repeat: no-repeat;
  background-size: 5px 5px;
}

option { background-color: var(--sc-color); }

/* Styled menu. Browsers without base-select keep their own native one */
@supports (appearance: base-select) {
  select,
  select::picker(select) {
    appearance: base-select;
  }

  select {
    align-items: center;
    padding-right: var(--control-x);
    background-image: none;
    cursor: pointer;
  }

  select::picker-icon {
    content: "";
    width: 8px;
    height: 8px;
    border: solid var(--text-color2);
    border-width: 0 2px 2px 0;
    transform: translateY(-2px) rotate(45deg);
    transition: transform 0.2s;
  }

  select:open::picker-icon { transform: translateY(2px) rotate(225deg); }
  select:open { border-color: var(--step-color); }

  select::picker(select) {
    margin-block: var(--space-2);
    padding: var(--space-2);
    border: 1px solid var(--line-color);
    border-radius: var(--round-4);
    background: var(--sc-color);
    box-shadow: 0 12px 32px rgb(0 0 0 / 0.4);
    opacity: 0;
    transform: translateY(calc(var(--space-2) * -1));
    transition:
      opacity 0.15s,
      transform 0.15s ease-out,
      display 0.15s allow-discrete,
      overlay 0.15s allow-discrete;
  }

  select:open::picker(select) {
    opacity: 1;
    transform: none;
  }

  @starting-style {
    select:open::picker(select) {
      opacity: 0;
      transform: translateY(calc(var(--space-2) * -1));
    }
  }

  option {
    min-height: 44px;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--round-3);
    background: none;
    color: var(--text-color2);
    font-size: 0.9375rem;
    cursor: pointer;
  }

  option:is(:hover, :focus-visible) {
    outline: none;
    background: var(--trd-color);
    color: var(--text-color);
  }

  option:checked {
    color: var(--text-color);
    font-weight: 500;
  }

  /* The placeholder is not a choice */
  option:disabled { display: none; }

  option::checkmark {
    content: "";
    order: 1;
    width: 16px;
    height: 16px;
    margin-left: auto;
    background: var(--step-color);
    mask: var(--check-icon) center / contain no-repeat;
  }
}

/* Choices */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.chip {
  position: relative;
  cursor: pointer;
}

.chip input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.chip span {
  display: block;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
  padding: var(--space-2) var(--control-x);
  border: 1px solid var(--border-color);
  border-radius: var(--round-full);
  font-size: 0.9375rem;
}

.chip:hover span { background: var(--trd-color); }
.chip:active span { transform: scale(0.94); }
.chip.pop { animation: rise 0.3s calc(var(--i) * 30ms) both; }

.chip input:checked + span {
  border-color: var(--step-color);
  background: var(--step-color);
  color: var(--bg-color);
}

.chip input:focus-visible + span {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.check {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  color: var(--text-color2);
  font-size: 0.9375rem;
  cursor: pointer;
}

.check input {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: var(--step-color);
}

.check a {
  color: var(--step-color);
  text-decoration: underline;
}

.error {
  animation: shake 0.35s;
  margin-top: var(--space-4);
  color: var(--error-color);
  font-size: 0.9375rem;
  white-space: pre-line;
}

/* Buttons */
.actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.primary,
.secondary {
  min-height: 48px;
  padding: var(--control-y) var(--space-5);
}

.actions button { transition: background-color 0.2s, border-color 0.2s, transform 0.15s; }
.actions button:active { transform: scale(0.97); }

.mark { transition: transform 1.2s; }
.holding .mark { transform: scale(1.35); }

.primary {
  background: var(--text-color);
  color: var(--bg-color);
}

.primary:not(.send):hover { background: var(--text-color2); }

.send {
  --hold-color: var(--step-color);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
}

.hint {
  margin-top: var(--space-2);
  color: var(--text-color3);
  font-size: 0.875rem;
  text-align: right;
}

.secondary {
  border-color: var(--border-color);
  background: none;
  color: var(--text-color);
}

.secondary:hover { background: var(--trd-color); }

.actions button:disabled {
  opacity: 0.6;
  cursor: default;
}

.done {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.done h2,
.done p,
.done button { animation: rise 0.4s both; }
.done h2 { animation-delay: 0.7s; }
.done p { animation-delay: 0.8s; }
.done button { animation-delay: 0.9s; }

/* Sent: three brand-colored arcs close into a ring, then the tick draws itself */
.seal {
  width: 84px;
  fill: none;
  stroke-width: 4;
  stroke-linecap: round;
}

.seal circle {
  stroke: var(--main1-color);
  stroke-dasharray: 27 73;
  transform: rotate(-90deg);
  transform-origin: center;
  animation: draw-arc 0.35s ease-out both;
}
.seal circle:nth-child(2) {
  stroke: var(--main2-color);
  transform: rotate(30deg);
  animation-delay: 0.15s;
}
.seal circle:nth-child(3) {
  stroke: var(--main3-color);
  transform: rotate(150deg);
  animation-delay: 0.3s;
}

.seal path {
  stroke: var(--text-color);
  stroke-dasharray: 100;
  stroke-linejoin: round;
  animation: draw-tick 0.35s 0.6s ease-out both;
}

/* Loading */
.form { animation: fade 0.3s; }

.invite-loading {
  width: 220px;
  height: 24px;
  margin-top: var(--space-3);
}

/* Step change: forward slides left, back slides right */
.forward-enter-active, .back-enter-active { transition: opacity 0.25s, transform 0.25s ease-out; }
.forward-leave-active, .back-leave-active { transition: opacity 0.15s, transform 0.15s ease-in; }
.forward-enter-from, .back-leave-to { opacity: 0; transform: translateX(var(--space-5)); }
.forward-leave-to, .back-enter-from { opacity: 0; transform: translateX(calc(var(--space-5) * -1)); }

.reveal-enter-active { transition: opacity 0.25s, transform 0.25s; }
.reveal-leave-active { transition: opacity 0.15s; }
.reveal-enter-from { opacity: 0; transform: translateY(calc(var(--space-2) * -1)); }
.reveal-leave-to { opacity: 0; }

.swap-leave-active { transition: opacity 0.2s, transform 0.2s; }
.swap-leave-to { opacity: 0; transform: scale(0.98); }

@keyframes fade { from { opacity: 0; } }
@keyframes rise { from { opacity: 0; transform: translateY(var(--space-2)); } }
@keyframes draw-arc { from { stroke-dasharray: 0 100; opacity: 0; } }
@keyframes draw-tick { from { stroke-dashoffset: 100; opacity: 0; } }
@keyframes shake {
  25% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-2px); }
}

/* The hold button keeps its fill: it shows how long is left */
@media (prefers-reduced-motion: reduce) {
  .join :not(.send),
  .join :not(.send)::before,
  .join :not(.send)::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 992px) {
  .join {
    grid-template: "head" auto "form" auto "info" auto "banner" auto / minmax(0, 600px);
  }

  .info {
    padding-top: var(--space-5);
    border-top: 1px solid var(--line-color);
  }

  .banner { margin-top: 0; }
}

@media (max-width: 480px) {
  h1 { font-size: 2rem; }

  .steps { margin-bottom: var(--space-5); }

  .pair { grid-template-columns: minmax(0, 1fr); }

  .actions .primary { flex: 1; }
}
</style>

<script setup lang="ts">
useHead({ title: 'Bize Katıl | Axonode' });
import { ref, reactive, computed, watch, onMounted } from "vue";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faCheck, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { useI18n } from "vue-i18n";
import { publicService } from "~/utils/api/publicService"; 
import { ApiError } from "~/utils/api/error";

const { t } = useI18n({ useScope: 'global' });

type ContactType =
  | "phone"
  | "instagram"
  | "discord"
  | "telegram"
  | "linkedin"
  | "";
type ExperienceLevel = "newbie" | "junior" | "mid" | "senior";
type EnglishLevel = "A1-A2" | "B1-B2" | "C1" | "C2" | "";

interface AppForm {
  fullname: string;
  email: string;
  birthdate: string;
  contact_type: ContactType;
  contact_value: string;
  english_level: EnglishLevel;
  experience_level: ExperienceLevel;
  reason: string;
  main_interest: string[];
  sub_interest: string[];
  other_interest: string;
  invite_token: string | null;
  agreed_to_terms: boolean;
  parental_consent: boolean;
  parent_mail: string
}

const router = useRouter();
const route = useRoute();

const MIN_AGE = 15; // also stated in application_form.validation.age_too_young
const stepKeys = ["personal_info", "profile", "final"];
const infoKeys = ["community", "review", "next_steps"];

const currentStep = ref(1);
const direction = ref<"forward" | "back">("forward");
const isMoving = ref(false); // true while one step slides out and the next comes in
const formEl = ref<HTMLFormElement | null>(null);
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const inviteToken = ref<string | null>(null);
const inviteNote = ref<string | null>(null);
const invitePending = ref(Boolean(route.query.invite));
const stepError = ref("");
const submitError = ref("");
const errorCount = ref(0); // a new key replays the error animation when the same error repeats

const form = reactive<AppForm>({
  fullname: "",
  email: "",
  birthdate: "",
  contact_type: "",
  contact_value: "",
  english_level: "",
  experience_level: "junior",
  reason: "",
  main_interest: [],
  sub_interest: [],
  other_interest: "",
  invite_token: null,
  agreed_to_terms: false,
  parental_consent: false,
  parent_mail: ""
});

const contactTypes: Record<string, null> = {
  discord: null,
  phone: null,
  instagram: null,
  telegram: null,
  linkedin: null,
};

const englishLevels: Record<string, { value: EnglishLevel }> = {
  a1_a2: { value: "A1-A2" },
  b1_b2: { value: "B1-B2" },
  c1: { value: "C1" },
  c2: { value: "C2" },
};

const experienceLevels: Record<string, null> = {
  newbie: null,
  junior: null,
  mid: null,
  senior: null,
};

const interestAreas = [
  {
    id: "technology",
    sub: [
      { id: "frontend" },
      { id: "backend" },
      { id: "ai" },
      { id: "system_design" },
      { id: "embedded" },
      { id: "cybersecurity" },
      { id: "gamedev" },
    ],
  },
  {
    id: "design",
    sub: [{ id: "uiux" }, { id: "graphic" }, { id: "3d" }, { id: "motion" }],
  },
  {
    id: "business",
    sub: [
      { id: "startup" },
      { id: "marketing" },
      { id: "sales" },
      { id: "product" },
    ],
  },
  {
    id: "creative",
    sub: [
      { id: "music" },
      { id: "writing" },
      { id: "film" },
      { id: "content" },
    ],
  },
  { id: "other", sub: [] },
];

onMounted(async () => {
  const token = route.query.invite as string;
  if (!token) return;

  try {
    const invite = await publicService.checkInvite(token);
    inviteToken.value = token;
    inviteNote.value = invite.note ?? null;
    form.invite_token = token;
  } catch (err) {
    if (err instanceof ApiError) {
      console.warn(
        `Invite token invalid (${err.status}) - proceeding without invite`
      );
    }
  } finally {
    invitePending.value = false;
  }
});

const selectedInterests = computed(() =>
  interestAreas.filter((interest) => form.main_interest.includes(interest.id))
);

const needsSubInterest = computed(() =>
  selectedInterests.value.some((interest) => interest.sub?.length)
);

const minBirthdate = computed(() => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 100);
  return d.toISOString().split('T')[0];
});

const maxBirthdate = computed(() => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - MIN_AGE);
  return d.toISOString().split('T')[0];
});

const isMinor = computed(() => {
  if (!form.birthdate) return false;
  const birth = new Date(form.birthdate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age < 18;
});

watch(
  () => form.main_interest,
  () => {
    form.sub_interest = [];
    if (!form.main_interest.includes("other")) {
      form.other_interest = "";
    }
  }
);

// An error goes away as soon as the answers change
watch(form, () => {
  stepError.value = "";
});

// Start each step at its heading, for sight and for screen readers
const focusHeading = (el: Element) => el.querySelector("h2")?.focus();

// Shows the browser's own message on the first missing field
const isFormValid = () => !isMoving.value && (formEl.value?.reportValidity() ?? false);

function goBack() {
  if (isMoving.value) return;
  direction.value = "back";
  isMoving.value = true;
  stepError.value = "";
  submitError.value = "";
  currentStep.value--;
}

function handleNextStep() {
  if (isMoving.value) return;
  stepError.value = "";
  errorCount.value++;

  if (currentStep.value === 1) {
    if (!form.birthdate) {
      stepError.value = t("application_form.validation.birthdate_required");
      return;
    }
    const birth = new Date(form.birthdate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    if (age < MIN_AGE) {
      stepError.value = t("application_form.validation.age_too_young");
      return;
    }
  }

  if (currentStep.value === 2) {
    if (!form.main_interest.length) {
      stepError.value = t("application_form.validation.select_interest");
      return;
    }
    if (form.main_interest.includes("other") && !form.other_interest.trim()) {
      stepError.value = t("application_form.validation.describe_interest");
      return;
    }
    if (needsSubInterest.value && !form.sub_interest.length) {
      stepError.value = t("application_form.validation.select_sub_interest");
      return;
    }
  }

  // The last step is sent only by holding the button, never by pressing Enter
  if (currentStep.value < 3) {
    direction.value = "forward";
    isMoving.value = true; // until the new step is in: ignores double clicks
    currentStep.value++;
  }
}

const submitForm = async () => {
  stepError.value = "";
  submitError.value = "";
  errorCount.value++;

  if (!form.agreed_to_terms) {
    stepError.value = t("application_form.validation.must_agree");
    return;
  }

  if (isMinor.value && !form.parental_consent) {
    stepError.value = t("application_form.validation.parental_consent_required");
    return;
  }

  if (!form.main_interest.length) {
    stepError.value = t("application_form.validation.select_main_interest");
    return;
  }

  if (needsSubInterest.value && !form.sub_interest.length) {
    stepError.value = t("application_form.validation.select_sub_interest");
    return;
  }

  isSubmitting.value = true;

  try {
    const normalizedMainInterests = form.main_interest.includes("other")
      ? [
          ...form.main_interest.filter((interest) => interest !== "other"),
          `other: ${form.other_interest.trim()}`,
        ]
      : form.main_interest;

    const payload: Record<string, any> = {
      fullname: form.fullname,
      email: form.email,
      birthdate: form.birthdate,
      contact_type: form.contact_type || null,
      contact_value: form.contact_value || null,
      english_level: form.english_level || null,
      experience_level: form.experience_level || null,
      reason: form.reason || null,
      main_interest: normalizedMainInterests,
      sub_interest: form.sub_interest,
      agreed_to_terms: form.agreed_to_terms,
    };

    if (isMinor.value) {
      payload.parental_consent = form.parental_consent;
      payload.parent_mail = form.parent_mail;
    }

    if (form.invite_token) {
      payload.invite_token = form.invite_token;
    }

    await publicService.submitApplication(payload);
    isSubmitted.value = true;
  } catch (err) {
    submitError.value =
      err instanceof ApiError
        ? err.message
        : t("application_form.validation.generic_error");
  } finally {
    isSubmitting.value = false;
  }
};
</script>
