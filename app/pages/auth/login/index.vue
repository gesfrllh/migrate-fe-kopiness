<template>
  <div class="px-12">
    <BaseCard title="testing">
      <template #content>
        <div>
          <BaseFormGroup label="Email" name="email" type="text" :value="model">
            <template #default="attrs">
              <BaseInput v-bind="attrs" v-model="model" />
            </template>
          </BaseFormGroup>
          <BaseFormGroup label="Password" name="password" type="password" :value="model">
            <template #default="attrs">
              <BaseInput v-bind="attrs" v-model="model" />
            </template>
          </BaseFormGroup>
        </div>
      </template>
      <template #actions>
        <BaseButton text-button="Submit" type="solid" size="lg"  variant="primary"/>
      </template>
    </BaseCard>   
  </div>
</template>


<script setup lang="ts">
const model = ref('')


</script>