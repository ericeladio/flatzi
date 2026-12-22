import { buildCourse, link, task, type CourseSeed } from './helpers'

const k8s = (path = ''): string => `https://kubernetes.io/docs/tutorials/kubernetes-basics/${path}`
const KUBECTL_REFERENCE = 'https://kubernetes.io/docs/reference/kubectl/quick-reference/'
const MINIKUBE_START = 'https://minikube.sigs.k8s.io/docs/start/'

const k8sBasicsSeed: CourseSeed = {
  id: 'k8s-basics',
  title: 'Kubernetes Basics',
  provider: 'Kubernetes',
  sourceUrl: k8s(),
  level: 'Beginner',
  accent: 'pink',
  summary:
    'The official six-module Kubernetes Basics course: create a cluster, deploy and explore an app, expose it with a Service, scale it, then perform a rolling update.',
  tags: ['Pods', 'Deployments', 'Services', 'Scaling', 'Rollouts'],
  weeks: [
    {
      label: 'Module 1',
      title: 'Create a cluster',
      theme: 'Start the cluster you will use for the whole course.',
      goal: 'Start a local cluster with Minikube and confirm kubectl can reach its node.',
      days: [
        {
          skill: 'Module 1',
          title: 'Create a cluster',
          summary: 'Start a local cluster with Minikube and confirm kubectl is connected.',
          tasks: [
            task(
              'Using Minikube to Create a Cluster',
              75,
              'Start Minikube, then check the cluster with `minikube status`, `kubectl cluster-info`, `kubectl get nodes` and `kubectl describe nodes`.',
              [
                link(
                  'Using Minikube to Create a Cluster',
                  k8s('create-cluster/cluster-intro/'),
                  'tutorial',
                ),
                link('Minikube start guide', MINIKUBE_START, 'docs'),
              ],
              'Minikube creates one node that acts as both the control plane and a worker.',
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 2',
      title: 'Deploy an app',
      theme: 'Put the sample app on the cluster and reach it through the API.',
      goal: 'Create the kubernetes-bootcamp Deployment and reach it through kubectl proxy.',
      days: [
        {
          skill: 'Module 2',
          title: 'Deploy an app',
          summary: 'Create the kubernetes-bootcamp Deployment and check that its pod is running.',
          tasks: [
            task(
              'Using kubectl to Create a Deployment',
              75,
              'Create the `kubernetes-bootcamp` Deployment from `gcr.io/google-samples/kubernetes-bootcamp:v1`, check its pod, start `kubectl proxy` in a second terminal and query `http://localhost:8001/version`.',
              [
                link(
                  'Using kubectl to Create a Deployment',
                  k8s('deploy-app/deploy-intro/'),
                  'tutorial',
                ),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'Keep the proxy running in its own terminal while you send requests to it.',
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 3',
      title: 'Explore your app',
      theme: 'Look inside a running pod.',
      goal: 'Inspect a pod with describe, logs and exec.',
      days: [
        {
          skill: 'Module 3',
          title: 'Explore your app',
          summary: 'Inspect a pod up close with describe, logs, environment and exec.',
          tasks: [
            task(
              'Viewing Pods and Nodes',
              75,
              'Find the pod name, run `kubectl describe pods`, read the pod logs, print the container environment with `kubectl exec` and run `cat server.js` inside the container.',
              [
                link('Viewing Pods and Nodes', k8s('explore/explore-intro/'), 'tutorial'),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 4',
      title: 'Expose your app publicly',
      theme: 'Give the app a stable network endpoint.',
      goal: 'Create a NodePort Service and reach kubernetes-bootcamp from outside the cluster.',
      days: [
        {
          skill: 'Module 4',
          title: 'Expose your app publicly',
          summary: 'Create a NodePort Service and reach the app from outside the cluster.',
          tasks: [
            task(
              'Using a Service to Expose Your App',
              75,
              'Create a NodePort Service for `kubernetes-bootcamp` on port 8080, find its assigned nodePort and curl the app through `$(minikube ip):$NODE_PORT`.',
              [
                link(
                  'Using a Service to Expose Your App',
                  k8s('expose/expose-intro/'),
                  'tutorial',
                ),
                link('Service concept', 'https://kubernetes.io/docs/concepts/services-networking/service/', 'docs'),
              ],
              'A Service finds its pods by label selector. The Service port and the NodePort are different ports.',
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 5',
      title: 'Scale your app',
      theme: 'Run more copies of the app.',
      goal: 'Scale kubernetes-bootcamp to four replicas and inspect the Deployment and ReplicaSet.',
      days: [
        {
          skill: 'Module 5',
          title: 'Scale your app',
          summary: 'Ask for four replicas and watch the Deployment and ReplicaSet respond.',
          tasks: [
            task(
              'Running Multiple Instances of Your App',
              75,
              'Scale `kubernetes-bootcamp` to four replicas, then inspect the Deployment, ReplicaSet and pods with `kubectl get` and `kubectl describe`.',
              [
                link(
                  'Running Multiple Instances of Your App',
                  k8s('scale/scale-intro/'),
                  'tutorial',
                ),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'The Service load-balances requests across every pod that matches its selector.',
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 6',
      title: 'Update your app',
      theme: 'Ship a new image and roll it back.',
      goal: 'Perform a rolling update, verify the new image and undo the rollout.',
      days: [
        {
          skill: 'Module 6',
          title: 'Update your app',
          summary: 'Roll out a new image, watch the rolling update, undo it and clean up.',
          tasks: [
            task(
              'Performing a Rolling Update',
              75,
              'Update the Deployment to `docker.io/jocatalin/kubernetes-bootcamp:v2`, follow `kubectl rollout status`, verify the new image on the pods, then roll back with `kubectl rollout undo`.',
              [
                link(
                  'Performing a Rolling Update',
                  k8s('update/update-intro/'),
                  'tutorial',
                ),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'After checking the rollout and rollback, delete the Service and Deployment and stop Minikube.',
            ),
          ],
        },
      ],
    },
  ],
}

export const k8sBasics = buildCourse(k8sBasicsSeed)
